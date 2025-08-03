import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.53.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { query, researchType, businessId, businessName, businessIndustry } = await req.json();
    const geminiApiKey = Deno.env.get('GEMINI_API_KEY');
    
    if (!geminiApiKey) {
      throw new Error('Gemini API key not configured');
    }

    // Get user from auth
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('No authorization header');
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: authHeader } } }
    );

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      throw new Error('Authentication failed');
    }

    console.log('Starting AI research for query:', query);

    // Create appropriate prompt based on research type
    let prompt = '';
    const contextInfo = businessName ? `Business Context: ${businessName} in ${businessIndustry || 'general'} industry.` : '';
    
    if (researchType === 'competitor_analysis') {
      prompt = `${contextInfo}
      
Conduct a comprehensive competitor analysis for: "${query}". 

Provide detailed insights on:
1. Top 5 competitors in this space
2. Their key strengths and weaknesses
3. Market positioning strategies
4. Pricing models
5. Unique value propositions
6. Market gaps and opportunities
7. Actionable recommendations

Return ONLY a JSON object in this exact format:
{
  "insights": [
    {
      "title": "Competitor Insight Title",
      "content": "Detailed analysis content",
      "actionItems": ["Action 1", "Action 2", "Action 3"]
    }
  ],
  "summary": "Brief summary of key findings",
  "nextSteps": ["Next step 1", "Next step 2"]
}`;
    } else if (researchType === 'market_research') {
      prompt = `${contextInfo}
      
Analyze the market landscape for: "${query}".

Provide insights on:
1. Market size and growth trends
2. Target demographics
3. Key market segments
4. Emerging trends and technologies
5. Regulatory considerations
6. Entry barriers
7. Growth opportunities

Return ONLY a JSON object in this exact format:
{
  "insights": [
    {
      "title": "Market Insight Title", 
      "content": "Detailed market analysis",
      "actionItems": ["Action 1", "Action 2", "Action 3"]
    }
  ],
  "summary": "Brief summary of market findings",
  "nextSteps": ["Next step 1", "Next step 2"]
}`;
    } else if (researchType === 'industry_trends') {
      prompt = `${contextInfo}
      
Research industry trends for: "${query}".

Focus on:
1. Emerging technologies and innovations
2. Market disruptions and changes
3. Consumer behavior shifts
4. Regulatory developments
5. Future outlook and predictions

Return ONLY a JSON object in this exact format:
{
  "insights": [
    {
      "title": "Trend Insight Title",
      "content": "Detailed trend analysis", 
      "actionItems": ["Action 1", "Action 2", "Action 3"]
    }
  ],
  "summary": "Brief summary of trend findings",
  "nextSteps": ["Next step 1", "Next step 2"]
}`;
    } else if (researchType === 'swot_analysis') {
      prompt = `${contextInfo}
      
Conduct a SWOT analysis for: "${query}".

Analyze:
1. Strengths - Internal positive factors
2. Weaknesses - Internal areas for improvement  
3. Opportunities - External positive factors
4. Threats - External challenges and risks

Return ONLY a JSON object in this exact format:
{
  "insights": [
    {
      "title": "SWOT Insight Title",
      "content": "Detailed SWOT analysis",
      "actionItems": ["Action 1", "Action 2", "Action 3"]
    }
  ],
  "summary": "Brief SWOT summary",
  "nextSteps": ["Next step 1", "Next step 2"]
}`;
    } else {
      prompt = `${contextInfo}
      
Research and analyze: "${query}". 

Provide comprehensive business insights including market analysis, competitive landscape, trends, and actionable recommendations.

Return ONLY a JSON object in this exact format:
{
  "insights": [
    {
      "title": "Business Insight Title",
      "content": "Detailed business analysis",
      "actionItems": ["Action 1", "Action 2", "Action 3"]
    }
  ],
  "summary": "Brief summary of findings",
  "nextSteps": ["Next step 1", "Next step 2"]
}`;
    }

    // Call Gemini API
    const geminiResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        }
      }),
    });

    if (!geminiResponse.ok) {
      const errorText = await geminiResponse.text();
      console.error('Gemini API error:', errorText);
      throw new Error(`Gemini API error: ${geminiResponse.status}`);
    }

    const geminiData = await geminiResponse.json();
    const generatedText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!generatedText) {
      throw new Error('No content generated from Gemini');
    }

    console.log('Generated research insights:', generatedText.substring(0, 200) + '...');

    // Try to parse as JSON, fallback to structured response
    let results;
    try {
      // Extract JSON from the response (in case it's wrapped in markdown)
      let jsonMatch = generatedText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        results = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No JSON found');
      }
    } catch {
      // If JSON parsing fails, create structured response
      results = {
        insights: [
          {
            title: "Research Results",
            content: generatedText,
            actionItems: ["Review the insights", "Implement relevant strategies", "Monitor results"]
          }
        ],
        summary: "AI-generated research results based on your query",
        nextSteps: ["Analyze findings", "Create action plan", "Execute strategy"]
      };
    }

    // Save research session to database
    const { data: session, error: dbError } = await supabase
      .from('research_sessions')
      .insert({
        user_id: user.id,
        business_id: businessId,
        research_type: researchType,
        title: `${researchType.replace('_', ' ')} research: ${query}`,
        query,
        results,
        insights_count: results.insights?.length || 0
      })
      .select()
      .single();

    if (dbError) {
      console.error('Database error:', dbError);
      // Don't throw error for database save failure, still return results
    }

    return new Response(JSON.stringify(results), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in ai-research function:', error);
    return new Response(JSON.stringify({ 
      error: error.message,
      success: false 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
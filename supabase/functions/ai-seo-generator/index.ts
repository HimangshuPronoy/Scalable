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
    const { topic, contentType, businessId, targetAudience, keywords, businessName, businessIndustry } = await req.json();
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

    console.log('Generating SEO content for:', topic);

    // Create SEO-focused prompt
    const contextInfo = businessName ? `Business Context: ${businessName} in ${businessIndustry || 'general'} industry.` : '';
    
    const prompt = `${contextInfo}

Generate comprehensive SEO content for: "${topic}"

Content Type: ${contentType}
Target Audience: ${targetAudience || 'general business audience'}
Focus Keywords: ${keywords || 'not specified'}

Please provide detailed SEO content strategy including:

1. **SEO Title Ideas** (5-7 compelling titles, 50-60 characters each)
2. **Meta Descriptions** (3-5 descriptions, 150-160 characters each)  
3. **Content Outline** (H1, H2, H3 structure with keyword integration)
4. **Keyword Suggestions** (primary, secondary, and long-tail keywords)
5. **Content Ideas** (5-10 article/blog post ideas related to the topic)
6. **Internal Linking Opportunities** (suggested page connections)
7. **FAQ Section** (5-7 common questions with optimized answers)

Return ONLY a JSON object in this exact format:
{
  "seo_titles": ["Title 1", "Title 2", "Title 3"],
  "meta_descriptions": ["Description 1", "Description 2"],
  "content_outline": {
    "h1": "Main heading",
    "sections": [
      {"h2": "Section title", "h3": ["Subsection 1", "Subsection 2"]},
      {"h2": "Another section", "h3": ["Subsection A", "Subsection B"]}
    ]
  },
  "keywords": {
    "primary": ["keyword1", "keyword2"],
    "secondary": ["keyword3", "keyword4"],
    "long_tail": ["long tail phrase 1", "long tail phrase 2"]
  },
  "content_ideas": ["Idea 1", "Idea 2", "Idea 3"],
  "internal_links": ["Page 1", "Page 2", "Page 3"],
  "faq": [
    {"question": "Question 1?", "answer": "Answer 1"},
    {"question": "Question 2?", "answer": "Answer 2"}
  ]
}`;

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
          temperature: 0.8,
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

    console.log('Generated SEO content:', generatedText.substring(0, 200) + '...');

    // Try to parse as JSON, fallback to structured text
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
      // If not valid JSON, structure the text response
      results = {
        content: generatedText,
        type: 'seo_content',
        topic,
        contentType,
        targetAudience,
        keywords: keywords?.split(',').map((k: string) => k.trim()) || []
      };
    }

    // Save SEO session to database
    const { data: session, error: dbError } = await supabase
      .from('research_sessions')
      .insert({
        user_id: user.id,
        business_id: businessId,
        research_type: 'seo',
        title: `SEO Content: ${topic}`,
        query: `${contentType} for ${topic}`,
        results,
        insights_count: typeof results === 'object' ? Object.keys(results).length : 1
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
    console.error('Error in ai-seo-generator function:', error);
    return new Response(JSON.stringify({ 
      error: error.message,
      success: false 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const geminiApiKey = Deno.env.get('GEMINI_API_KEY');

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { query, business_type, business_name } = await req.json();

    if (!geminiApiKey) {
      throw new Error('Gemini API key not configured');
    }

    console.log('Finding resources for:', { query, business_type, business_name });

    const prompt = `You are an expert business consultant and researcher. Find and recommend the best resources for this query: "${query}"

Business Context:
- Business Type: ${business_type}
- Business Name: ${business_name}

Please provide 6-9 high-quality, diverse resources that would be genuinely helpful. Include a mix of:
- Tools and software solutions
- Educational articles and guides
- Online courses or training
- Books or publications
- Video content
- Industry-specific resources

For each resource, provide:
1. Title (concise and descriptive)
2. Description (2-3 sentences explaining what it is and why it's valuable)
3. URL (real, working URLs to actual resources)
4. Type (article, tool, course, video, book)
5. Difficulty (beginner, intermediate, advanced)
6. Rating (1-5 scale, realistic assessment)
7. Source (the website/platform name)

Focus on current, reputable sources. Prioritize actionable resources that provide real value.

Return ONLY a JSON object in this exact format:
{
  "resources": [
    {
      "title": "Resource Title",
      "description": "Detailed description of the resource and its benefits",
      "url": "https://example.com/resource",
      "type": "tool",
      "difficulty": "intermediate", 
      "rating": 4.5,
      "source": "Platform Name"
    }
  ]
}`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${geminiApiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!generatedText) {
      throw new Error('No response from Gemini API');
    }

    console.log('Raw Gemini response:', generatedText);

    // Extract JSON from the response
    let jsonMatch = generatedText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Could not extract JSON from response');
    }

    const resourceData = JSON.parse(jsonMatch[0]);

    // Validate the structure
    if (!resourceData.resources || !Array.isArray(resourceData.resources)) {
      throw new Error('Invalid response structure');
    }

    // Clean and validate each resource
    const cleanedResources = resourceData.resources.map((resource: any) => ({
      title: resource.title || 'Untitled Resource',
      description: resource.description || 'No description available',
      url: resource.url || '#',
      type: ['article', 'tool', 'course', 'video', 'book'].includes(resource.type) 
        ? resource.type : 'article',
      difficulty: ['beginner', 'intermediate', 'advanced'].includes(resource.difficulty)
        ? resource.difficulty : 'intermediate',
      rating: Math.min(5, Math.max(1, parseFloat(resource.rating) || 4.0)),
      source: resource.source || 'Unknown Source'
    }));

    console.log(`Successfully found ${cleanedResources.length} resources`);

    return new Response(JSON.stringify({ 
      resources: cleanedResources,
      query: query,
      timestamp: new Date().toISOString()
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in ai-resource-finder function:', error);
    return new Response(JSON.stringify({ 
      error: error.message,
      resources: []
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
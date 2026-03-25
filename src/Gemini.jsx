const Api_Url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyCj0VT_peWrSr7V7Uys6hAHWRoaqGm48YU";

export async function generateReponse(preUser) {
  const parts = [
    { text: preUser.prompt }
  ];

  // If image data is available, add it to parts
  if (preUser.data) {
    parts.push({
      inline_data: {
        mime_type: preUser.min_type,
        data: preUser.data
      }
    });
  }

  const requestOptions = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          parts: parts
        }
      ]
    })
  };

  try {
    const response = await fetch(Api_Url, requestOptions);
    const data = await response.json();
    let apiresponse=data.candidates[0].content.parts[0].text.replace(/\*\*(.?)\*\*/g,"$1").trim()
    
    return apiresponse;
  } catch (error) {
    console.error("Error from Gemini API:", error);
    return null;
  }
}

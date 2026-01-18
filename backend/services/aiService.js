// const axios = require("axios");

// // ✅ Updated to the stable v1 inference URL
// const HF_API_URL = "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2";

// const improveResumeText = async (text, tone) => {
//   try {
//     const headers = {
//       Authorization: `Bearer ${process.env.HF_API_KEY}`,
//       "Content-Type": "application/json"
//     };

//     let prompt = "";
//     if (tone === "formal") {
//       prompt = `Rewrite this resume content to be professional and executive: \n\n ${text}`;
//     } else if (tone === "modern") {
//       prompt = `Rewrite this resume to be punchy and modern for a tech company: \n\n ${text}`;
//     } else {
//       prompt = `Clean up this resume text to be concise: \n\n ${text}`;
//     }

//     const response = await axios.post(
//       HF_API_URL,
//       { 
//         inputs: prompt,
//         parameters: { 
//           return_full_text: false,
//           max_new_tokens: 500 
//         }
//       },
//       { headers }
//     );

//     // If the model is loading, Hugging Face returns a 503 or an error object
//     if (response.data.error) {
//        throw new Error(response.data.error);
//     }

//     // Standard response format is an array [{ generated_text: "..." }]
//     return response.data[0].generated_text;

//   } catch (error) {
//     console.error("AI SERVICE ERROR:", error.response?.data || error.message);
    
//     // If you see a 503, the model is just 'waking up'
//     if (error.response?.status === 503) {
//       throw new Error("AI is loading. Please try again in 30 seconds.");
//     }
    
//     throw new Error("AI processing failed. Check your API Key permissions.");
//   }
// };

// module.exports = { improveResumeText };

// const normalizeText = require("../utils/textNormalizer");

// const improveResumeText = async (text, tone) => {
//   text = normalizeText(text);
//   let improvedText = text;

//   // Normalize whitespace
//   improvedText = improvedText.replace(/\s+/g, " ").trim();

//   // Tone adjustments
//   if (tone === "formal") {
//     improvedText = improvedText
//       .replace(/I worked on/gi, "Developed")
//       .replace(/helped/gi, "Assisted with")
//       .replace(/made/gi, "Implemented")
//       .replace(/got/gi, "Obtained");
//   }

//   if (tone === "modern") {
//     improvedText = improvedText
//       .replace(/responsible for/gi, "Owned")
//       .replace(/worked on/gi, "Built")
//       .replace(/using/gi, "leveraging");
//   }

//   if (tone === "concise") {
//     improvedText = improvedText
//       .split(".")
//       .map(s => s.trim())
//       .filter(Boolean)
//       .slice(0, 8)
//       .join(". ") + ".";
//   }

//   // ATS optimization (keywords emphasis)
//   improvedText +=
//     "\n\nSkills: JavaScript, Node.js, REST APIs, MongoDB, Problem Solving, Team Collaboration";

//   return improvedText;
// };

// module.exports = { improveResumeText };


const axios = require("axios");

const HF_API_URL =
  "https://api-inference.huggingface.co/models/google/flan-t5-base";

const headers = {
  Authorization: `Bearer ${process.env.HF_API_KEY}`,
  "Content-Type": "application/json"
};

const improveResumeText = async (text, tone) => {
  let instruction = "";

  if (tone === "formal") {
    instruction = "Rewrite this resume text in a formal, professional tone.";
  } else if (tone === "modern") {
    instruction = "Rewrite this resume text in a modern, engaging tone.";
  } else {
    instruction = "Rewrite this resume text to be concise and ATS optimized.";
  }

  const prompt = `${instruction}\n\n${text}`;

  const response = await axios.post(
    HF_API_URL,
    { inputs: prompt },
    { headers }
  );

  // 🔴 Handle loading state
  if (response.data.error) {
    throw new Error(response.data.error);
  }

  return response.data[0].generated_text;
};


module.exports = { improveResumeText };

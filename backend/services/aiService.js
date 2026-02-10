// AI Service — OpenAI API integration stub
// This will be expanded to handle text simplification and chatbot support

const OPENAI_API_KEY = process.env.OPENAI_API_KEY

exports.simplifyText = async (text) => {
  // TODO: Integrate with OpenAI API to simplify complex health text
  // into plain English for users with low health literacy
  return {
    original: text,
    simplified: text, // placeholder
  }
}

exports.chatResponse = async (message) => {
  // TODO: Integrate with OpenAI API for conversational health info support
  return {
    reply: 'AI chatbot integration coming soon.',
  }
}

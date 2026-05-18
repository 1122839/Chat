export function aiReply(text){

  if(text.includes("hello")) return "👋 Hello!";
  if(text.includes("help")) return "⚡ I can help you chat!";

  return "🤖 I got: " + text;
}
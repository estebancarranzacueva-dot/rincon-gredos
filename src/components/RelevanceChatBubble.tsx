import Script from "next/script";

export default function RelevanceChatBubble() {
  return (
    <Script
      strategy="lazyOnload"
      src="https://app.relevanceai.com/embed/chat-bubble.js"
      data-relevanceai-share-id="d7b62b/736ffddd-2353-4bae-b5b4-fe31657cb44a/e1a3f117-8395-44f3-bbf0-cbb67b067449"
      data-share-styles="hide_tool_steps=false&hide_file_uploads=false&hide_conversation_list=false&bubble_style=agent&primary_color=%23685FFF&bubble_icon=pd%2Fchat&input_placeholder_text=Type+your+message...&hide_logo=false&hide_description=false"
    />
  );
}

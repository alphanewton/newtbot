export const dynamic = "force-dynamic";

import Messages from "@/components/Messages";
import { serverClient } from "@/graphql/apolloClient";
import { GET_CHAT_SESSION_MESSAGES } from "@/graphql/queries/queries";
import {
  GetChatSessionMessagesResponse,
  GetChatSessionMessagesVariables,
} from "@/types/type";

async function ReviewSession({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await serverClient.query<
    GetChatSessionMessagesResponse,
    GetChatSessionMessagesVariables
  >({
    query: GET_CHAT_SESSION_MESSAGES,
    variables: { id: parseInt(id as string) },
  });

  // Add error handling and null checks
  if (!result.data?.chat_sessions) {
    throw new Error("Chat session not found");
  }

  const {
    id: chatSessionId,
    messages,
    created_at,
    chatbots: { name },
    guests: { name: guestName, email },
  } = result.data.chat_sessions;

  return (
    <div className="flex-1 p-10 pb-24">
      <h1 className="text-xl lg:text-3xl font-semibold">Session Review</h1>
      <p className="font-light text-xs text-gray-400 mt-2">
        Started at {new Date(created_at).toLocaleDateString()}
      </p>

      <h2 className="font-light mt-2">
        Between {name} &{" "}
        <span className="font-extrabold">
          {guestName} ({email})
        </span>
      </h2>

      <hr className="my-10" />

      <Messages messages={messages} chatbotName={name} />
    </div>
  );
}

export default ReviewSession;

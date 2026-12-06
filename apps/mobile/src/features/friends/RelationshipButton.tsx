import { Alert } from "react-native";

import { errorMessage } from "@/lib/errors";
import {
  RelationshipStatus,
  useAcceptFriendRequestMutation,
  useSendFriendRequestMutation,
  useUnfriendMutation,
  useWithdrawFriendRequestMutation,
} from "@/lib/graphql/generated";
import { Button, Row } from "@/ui/components";
import { spacing } from "@/ui/theme";

const FRIEND_ERRORS: Record<string, string> = {
  FRIEND_REQUEST_LIMIT: "Bạn đã gửi quá nhiều lời mời. Hãy thử lại sau.",
  FRIEND_LIMIT: "Danh sách bạn bè đã đầy.",
};

/**
 * Every action between two learners, from the status the backend reports:
 * add, cancel, accept, decline, unfriend. `onChanged` re-reads whatever the
 * screen shows.
 */
export function RelationshipButton({
  userId,
  status,
  requestId,
  onChanged,
  compact,
}: {
  userId: string;
  status: RelationshipStatus;
  requestId?: string | null;
  onChanged: () => void;
  compact?: boolean;
}) {
  const [send, sendState] = useSendFriendRequestMutation();
  const [accept, acceptState] = useAcceptFriendRequestMutation();
  const [withdraw, withdrawState] = useWithdrawFriendRequestMutation();
  const [unfriend, unfriendState] = useUnfriendMutation();
  const size = compact ? "sm" : "md";

  const run = (operation: Promise<unknown>) =>
    void operation
      .then(onChanged)
      .catch((failure) =>
        Alert.alert(
          "Chưa thực hiện được",
          errorMessage(failure, FRIEND_ERRORS),
        ),
      );

  function confirmUnfriend() {
    Alert.alert(
      "Huỷ kết bạn?",
      "Hai bạn sẽ không còn là bạn bè. Bạn có thể gửi lại lời mời bất cứ lúc nào.",
      [
        { text: "Giữ lại", style: "cancel" },
        {
          text: "Huỷ kết bạn",
          style: "destructive",
          onPress: () => run(unfriend({ variables: { userId } })),
        },
      ],
    );
  }

  switch (status) {
    case RelationshipStatus.NONE:
      return (
        <Button
          title="Kết bạn"
          icon="person-add-outline"
          size={size}
          loading={sendState.loading}
          onPress={() => run(send({ variables: { addresseeId: userId } }))}
        />
      );
    case RelationshipStatus.REQUEST_SENT:
      return (
        <Button
          title="Huỷ lời mời"
          variant="secondary"
          size={size}
          loading={withdrawState.loading}
          onPress={() =>
            requestId && run(withdraw({ variables: { requestId } }))
          }
        />
      );
    case RelationshipStatus.REQUEST_RECEIVED:
      return (
        <Row gap={spacing.sm}>
          <Button
            title="Chấp nhận"
            size={size}
            loading={acceptState.loading}
            onPress={() =>
              requestId && run(accept({ variables: { requestId } }))
            }
          />
          <Button
            title="Từ chối"
            variant="ghost"
            size={size}
            onPress={() =>
              requestId && run(withdraw({ variables: { requestId } }))
            }
          />
        </Row>
      );
    case RelationshipStatus.FRIENDS:
      // A list of friends shows no button: unfriending is done from the wall.
      return compact ? null : (
        <Button
          title="Huỷ kết bạn"
          icon="person-remove-outline"
          variant="secondary"
          size={size}
          loading={unfriendState.loading}
          onPress={confirmUnfriend}
        />
      );
    default:
      return null;
  }
}

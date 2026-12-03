"use client";
import { Badge, Button, Card, SimpleGrid, Stack, Text } from "@mantine/core";
import Link from "next/link";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { Page, PageHeader } from "@/shared/components/Page";

export function StaffHomeView() {
  const { isVi } = useLanguage();
  return (
    <Page>
      <Stack gap="xl">
        <PageHeader
          above={
            <Badge w="fit-content" color="teal">
              Staff
            </Badge>
          }
          title={isVi ? "Công việc của tôi" : "My work"}
          description={
            isVi
              ? "Soạn nội dung và đề thi, rồi chấm bài Writing/Speaking đang chờ. Tiếp tục từ đúng nơi bạn đã dừng."
              : "Author content and exams, then grade the Writing/Speaking answers waiting for you. Continue where you left off."
          }
        />
        <SimpleGrid cols={{ base: 1, md: 2 }}>
          <Card>
            <Stack>
              <Text fw={700}>
                {isVi ? "Soạn nội dung học" : "Author learning content"}
              </Text>
              <Text size="sm" c="dimmed">
                Flashcard · Quiz · Dictation
              </Text>
              <Button component={Link} href="/admin/content" variant="default">
                {isVi ? "Quản lý nội dung" : "Manage content"}
              </Button>
            </Stack>
          </Card>
          <Card>
            <Stack>
              <Text fw={700}>
                {isVi ? "Soạn và kiểm tra đề thi" : "Author and preview exams"}
              </Text>
              <Text size="sm" c="dimmed">
                {isVi
                  ? "Cấu trúc đề, câu hỏi, đáp án và media trước khi gửi duyệt."
                  : "Paper structure, questions, answers and media before review."}
              </Text>
              <Button component={Link} href="/admin/exams" variant="default">
                {isVi ? "Mở đề thi" : "Open exams"}
              </Button>
            </Stack>
          </Card>
          <Card>
            <Stack>
              <Text fw={700}>
                {isVi ? "Chấm bài Writing/Speaking" : "Grade Writing/Speaking"}
              </Text>
              <Text size="sm" c="dimmed">
                {isVi
                  ? "Bài làm trong đề thi đang chờ người chấm và kiểm tra điểm."
                  : "Answers in exam papers waiting for a grader and score checks."}
              </Text>
              <Button component={Link} href="/admin/gradings" variant="default">
                {isVi ? "Mở hàng chờ chấm" : "Open grading queue"}
              </Button>
            </Stack>
          </Card>
        </SimpleGrid>
      </Stack>
    </Page>
  );
}

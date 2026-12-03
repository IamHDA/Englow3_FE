"use client";

import {
  ActionIcon,
  Avatar,
  Badge,
  Box,
  Button,
  CopyButton,
  Flex,
  Group,
  Paper,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Pencil,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { Gender, OnboardingStep, Role } from "@/lib/graphql/generated";
import type { AppTranslations } from "@/shared/constants/translations";
import type { AccountProfile } from "../../../types";
import { AvatarPicker } from "../AvatarPicker";
import classes from "./ProfileHeader.module.css";

type ProfileHeaderProps = {
  profile: NonNullable<AccountProfile>;
};

function onboardingStepLabel(step: OnboardingStep, t: AppTranslations): string {
  switch (step) {
    case OnboardingStep.LEARNING_PURPOSES:
      return t.account.onboardingStepLearningPurposes;
    case OnboardingStep.CERTIFICATE_TARGET:
      return t.account.onboardingStepCertificateTarget;
    case OnboardingStep.CURRENT_LEVEL:
      return t.account.currentLevelLabel;
    case OnboardingStep.LEARNING_GOAL:
      return t.account.onboardingStepLearningGoal;
    case OnboardingStep.TARGET_SKILLS:
      return t.account.targetSkillsLabel;
    case OnboardingStep.COMPLETED:
      return t.account.onboardingReady;
  }
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  const [pickingAvatar, setPickingAvatar] = useState(false);
  const { t } = useLanguage();
  const genderLabel =
    profile.gender === Gender.MALE
      ? t.account.male
      : profile.gender === Gender.FEMALE
        ? t.account.female
        : profile.gender === Gender.OTHER
          ? t.account.otherGender
          : null;
  const isOnboardingComplete =
    profile.onboardingStep === OnboardingStep.COMPLETED;

  return (
    <Paper radius="lg" withBorder className={classes.headerPaper}>
      <Box
        className={classes.banner}
        style={
          profile.bannerUrl
            ? { backgroundImage: `url(${profile.bannerUrl})` }
            : undefined
        }
        aria-hidden="true"
      />
      <Flex
        direction={{ base: "column", sm: "row" }}
        align="flex-start"
        gap={{ base: "sm", sm: "lg" }}
        p={{ base: "lg", sm: "xl" }}
        pt={0}
      >
        <Box className={classes.avatarWrapper}>
          <Avatar
            src={profile.avatarUrl}
            name={profile.displayName || profile.fullName}
            radius="xl"
            className={classes.avatar}
          />
          <ActionIcon
            radius="xl"
            size={40}
            color="navy"
            className={classes.editAvatar}
            onClick={() => setPickingAvatar(true)}
            aria-label={t.account.changeAvatar}
            title={t.account.changeAvatar}
          >
            <Pencil size={16} aria-hidden="true" />
          </ActionIcon>
        </Box>
        <Stack gap="sm" flex={1} miw={0} pt={{ base: 0, sm: "lg" }} w="100%">
          <Flex
            direction={{ base: "column", md: "row" }}
            align={{ base: "flex-start", md: "center" }}
            justify="space-between"
            gap="sm"
          >
            <Stack gap={4} miw={0}>
              <Title order={2} size="h3" c="ink.9" className={classes.identity}>
                {profile.fullName || profile.displayName}
              </Title>
              {profile.displayName && (
                <Text size="sm" c="ink.5" className={classes.identity}>
                  @{profile.displayName}
                </Text>
              )}
            </Stack>
            {profile.role === Role.LEARNER && (
              <Badge
                color={isOnboardingComplete ? "teal" : "orange"}
                variant="light"
                className={classes.status}
                leftSection={
                  isOnboardingComplete ? (
                    <CheckCircle2 size={13} aria-hidden="true" />
                  ) : (
                    <Sparkles size={13} aria-hidden="true" />
                  )
                }
              >
                {isOnboardingComplete
                  ? t.account.onboardingReady
                  : onboardingStepLabel(profile.onboardingStep, t)}
              </Badge>
            )}
          </Flex>
          <Flex
            direction={{ base: "column", sm: "row" }}
            align={{ base: "flex-start", sm: "center" }}
            gap={{ base: "xs", sm: "lg" }}
            wrap="wrap"
            className={classes.details}
          >
            <Group gap={6} wrap="nowrap" miw={0} maw="100%">
              <Mail size={15} className={classes.infoIcon} aria-hidden="true" />
              <Text size="sm" c="ink.6" className={classes.identity}>
                {profile.email}
              </Text>
            </Group>
            {genderLabel && (
              <Text size="sm" c="ink.6">
                {t.account.gender}: {genderLabel}
              </Text>
            )}
            <CopyButton value={profile.id}>
              {({ copied, copy }) => (
                <Button
                  variant="subtle"
                  color={copied ? "teal" : "navy"}
                  size="xs"
                  onClick={copy}
                  aria-label={
                    copied ? t.common.copied : t.account.clickToCopyId
                  }
                  title={profile.id}
                  leftSection={
                    copied ? (
                      <Check size={14} aria-hidden="true" />
                    ) : (
                      <Copy size={14} aria-hidden="true" />
                    )
                  }
                  className={classes.copyButton}
                >
                  {copied
                    ? t.common.copied
                    : `${t.account.studentId}: ${profile.id.slice(0, 8)}…`}
                </Button>
              )}
            </CopyButton>
          </Flex>
        </Stack>
      </Flex>
      <AvatarPicker
        opened={pickingAvatar}
        onClose={() => setPickingAvatar(false)}
        currentUrl={profile.avatarUrl}
      />
    </Paper>
  );
}

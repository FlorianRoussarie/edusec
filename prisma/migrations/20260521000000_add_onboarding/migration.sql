-- Add onboarding state for first-run user setup.
ALTER TABLE `User`
  ADD COLUMN `onboardingCompletedAt` DATETIME(3) NULL;

CREATE INDEX `User_role_onboardingCompletedAt_idx`
  ON `User`(`role`, `onboardingCompletedAt`);

-- Store the initial recovery path on the followed addiction.
ALTER TABLE `UserAddiction`
  ADD COLUMN `goal` ENUM('QUIT_TOTAL', 'REDUCE_PROGRESSIVELY', 'TRACK_ONLY') NOT NULL DEFAULT 'QUIT_TOTAL',
  ADD COLUMN `dependencyLevel` INTEGER NULL,
  ADD COLUMN `difficultMoments` JSON NULL;

CREATE INDEX `UserAddiction_userId_goal_idx`
  ON `UserAddiction`(`userId`, `goal`);

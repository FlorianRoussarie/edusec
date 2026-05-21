import {
  ArticleStatus,
  BadgeCategory,
  CravingResult,
  GoalStatus,
  MessageStatus,
  PostStatus,
  Prisma,
  PrismaClient,
  ProfessionalVerificationStatus,
  RecoveryGoal,
  ReportReason,
  UserAddictionStatus,
  UserRole,
} from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const day = 24 * 60 * 60 * 1000;
const now = new Date();
const daysAgo = (days: number) => new Date(now.getTime() - days * day);
const daysFromNow = (days: number) => new Date(now.getTime() + days * day);

async function cleanDatabase() {
  await prisma.passwordResetToken.deleteMany();
  await prisma.message.deleteMany();
  await prisma.report.deleteMany();
  await prisma.like.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.post.deleteMany();
  await prisma.article.deleteMany();
  await prisma.userBadge.deleteMany();
  await prisma.badge.deleteMany();
  await prisma.goal.deleteMany();
  await prisma.journalEntry.deleteMany();
  await prisma.craving.deleteMany();
  await prisma.userAddiction.deleteMany();
  await prisma.professional.deleteMany();
  await prisma.addiction.deleteMany();
  await prisma.user.deleteMany();
}

async function main() {
  await cleanDatabase();

  const passwordHash = await bcrypt.hash("Password123!", 12);

  const tobacco = await prisma.addiction.create({
    data: {
      name: "Tabac",
      slug: "tabac",
      icon: "cigarette-off",
      description:
        "Parcours d'aide a l'arret du tabac avec suivi des envies, streaks et economies.",
    },
  });

  const alcohol = await prisma.addiction.create({
    data: {
      name: "Alcool",
      slug: "alcool",
      icon: "glass-water",
      description:
        "Parcours extensible pour reduire ou arreter une consommation d'alcool.",
    },
  });

  const sugar = await prisma.addiction.create({
    data: {
      name: "Sucre",
      slug: "sucre",
      icon: "apple",
      description:
        "Parcours de test pour suivre les habitudes liees aux envies sucrees.",
    },
  });

  await prisma.addiction.createMany({
    data: [
      {
        name: "Vape",
        slug: "vape",
        icon: "cloud",
        description: "Parcours pour suivre ou reduire la vape.",
      },
      {
        name: "Ecrans",
        slug: "ecrans",
        icon: "monitor",
        description: "Parcours pour reprendre la main sur le temps d'ecran.",
      },
      {
        name: "Jeux d'argent",
        slug: "jeux-argent",
        icon: "badge-euro",
        description: "Parcours pour suivre les envies liees aux jeux d'argent.",
      },
      {
        name: "Autre",
        slug: "autre",
        icon: "sparkle",
        description: "Parcours adaptable pour une autre addiction.",
      },
    ],
  });

  const alice = await prisma.user.create({
    data: {
      email: "alice.martin@example.com",
      username: "alice-m",
      passwordHash,
      name: "Alice Martin",
      bio: "En arret du tabac depuis quelques jours, motivee par les petites victoires.",
      role: UserRole.USER,
      isEmailVerified: true,
      onboardingCompletedAt: daysAgo(8),
      lastLoginAt: daysAgo(1),
    },
  });

  const mehdi = await prisma.user.create({
    data: {
      email: "mehdi.bernard@example.com",
      username: "mehdi-b",
      passwordHash,
      name: "Mehdi Bernard",
      bio: "Cherche un cadre simple pour tenir apres les repas et le soir.",
      role: UserRole.USER,
      isEmailVerified: true,
      onboardingCompletedAt: daysAgo(3),
      lastLoginAt: daysAgo(2),
    },
  });

  const clara = await prisma.user.create({
    data: {
      email: "clara.nguyen@example.com",
      username: "clara-nguyen",
      passwordHash,
      name: "Clara Nguyen",
      role: UserRole.PROFESSIONAL,
      isEmailVerified: true,
      lastLoginAt: daysAgo(1),
    },
  });

  const admin = await prisma.user.create({
    data: {
      email: "admin@addictless.test",
      username: "admin",
      passwordHash,
      name: "Admin AddictLess",
      role: UserRole.ADMIN,
      isEmailVerified: true,
    },
  });

  await prisma.professional.create({
    data: {
      userId: clara.id,
      displayName: "Dr Clara Nguyen",
      specialty: "Tabacologie et prevention",
      bio: "Accompagne les personnes qui veulent sortir du tabac avec des objectifs progressifs.",
      licenseNumber: "RPPS-SEED-0001",
      contactEmail: "clara.nguyen@example.com",
      websiteUrl: "https://addictless.local/professionnels/clara-nguyen",
      verificationStatus: ProfessionalVerificationStatus.VERIFIED,
      verifiedAt: daysAgo(30),
    },
  });

  const aliceTobacco = await prisma.userAddiction.create({
    data: {
      userId: alice.id,
      addictionId: tobacco.id,
      startDate: daysAgo(8),
      goal: RecoveryGoal.QUIT_TOTAL,
      averageConsumptionBeforeQuit: new Prisma.Decimal("15"),
      consumptionUnit: "cigarettes/jour",
      pricePerUnit: new Prisma.Decimal("0.55"),
      dependencyLevel: 7,
      difficultMoments: ["pause cafe", "stress", "apres le repas"],
      currentStreak: 8,
      bestStreak: 8,
      status: UserAddictionStatus.ACTIVE,
    },
  });

  const mehdiTobacco = await prisma.userAddiction.create({
    data: {
      userId: mehdi.id,
      addictionId: tobacco.id,
      startDate: daysAgo(3),
      goal: RecoveryGoal.REDUCE_PROGRESSIVELY,
      averageConsumptionBeforeQuit: new Prisma.Decimal("8"),
      consumptionUnit: "cigarettes/jour",
      pricePerUnit: new Prisma.Decimal("0.60"),
      dependencyLevel: 6,
      difficultMoments: ["apres le diner", "fatigue", "soir"],
      currentStreak: 3,
      bestStreak: 5,
      status: UserAddictionStatus.ACTIVE,
    },
  });

  await prisma.userAddiction.create({
    data: {
      userId: mehdi.id,
      addictionId: sugar.id,
      startDate: daysAgo(14),
      goal: RecoveryGoal.TRACK_ONLY,
      averageConsumptionBeforeQuit: new Prisma.Decimal("2"),
      consumptionUnit: "snacks/jour",
      pricePerUnit: new Prisma.Decimal("1.80"),
      dependencyLevel: 4,
      difficultMoments: ["fin d'apres-midi", "ennui"],
      currentStreak: 6,
      bestStreak: 9,
      status: UserAddictionStatus.PAUSED,
    },
  });

  await prisma.craving.createMany({
    data: [
      {
        userId: alice.id,
        userAddictionId: aliceTobacco.id,
        intensity: 7,
        emotion: "stress",
        location: "pause cafe au travail",
        note: "Respiration pendant cinq minutes, puis marche courte.",
        result: CravingResult.RESISTED,
        occurredAt: daysAgo(2),
      },
      {
        userId: alice.id,
        userAddictionId: aliceTobacco.id,
        intensity: 4,
        emotion: "ennui",
        location: "maison",
        note: "Envie passee apres un appel avec la communaute.",
        result: CravingResult.AVOIDED,
        occurredAt: daysAgo(1),
      },
      {
        userId: mehdi.id,
        userAddictionId: mehdiTobacco.id,
        intensity: 8,
        emotion: "fatigue",
        location: "apres le diner",
        note: "A note le declencheur pour preparer un rituel du soir.",
        result: CravingResult.PENDING,
        occurredAt: daysAgo(1),
      },
    ],
  });

  await prisma.journalEntry.createMany({
    data: [
      {
        userId: alice.id,
        userAddictionId: aliceTobacco.id,
        title: "Premier week-end sans tabac",
        content:
          "Le matin reste sensible, mais voir la serie monter me donne envie de continuer.",
        mood: 7,
        energy: 6,
        entryDate: daysAgo(3),
      },
      {
        userId: mehdi.id,
        userAddictionId: mehdiTobacco.id,
        title: "Changer le rituel du soir",
        content:
          "Je remplace la cigarette apres le diner par une marche de dix minutes.",
        mood: 6,
        energy: 5,
        entryDate: daysAgo(1),
      },
    ],
  });

  await prisma.goal.createMany({
    data: [
      {
        userId: alice.id,
        userAddictionId: aliceTobacco.id,
        title: "Atteindre 14 jours sans cigarette",
        description: "Consolider les deux premieres semaines avec un rituel anti-envie.",
        targetValue: 14,
        targetUnit: "jours",
        targetDate: daysFromNow(6),
        status: GoalStatus.ACTIVE,
      },
      {
        userId: mehdi.id,
        userAddictionId: mehdiTobacco.id,
        title: "Noter chaque envie forte",
        description: "Comprendre les declencheurs avant de changer les habitudes.",
        targetValue: 7,
        targetUnit: "envies notees",
        targetDate: daysFromNow(7),
        status: GoalStatus.ACTIVE,
      },
    ],
  });

  const streakBadge = await prisma.badge.create({
    data: {
      name: "7 jours solides",
      slug: "7-jours-solides",
      description: "Attribue apres une premiere semaine complete sans consommation.",
      icon: "flame",
      category: BadgeCategory.STREAK,
      points: 50,
    },
  });

  const communityBadge = await prisma.badge.create({
    data: {
      name: "Soutien communaute",
      slug: "soutien-communaute",
      description: "Attribue aux membres qui encouragent les autres.",
      icon: "users",
      category: BadgeCategory.COMMUNITY,
      points: 30,
    },
  });

  await prisma.userBadge.createMany({
    data: [
      {
        userId: alice.id,
        badgeId: streakBadge.id,
        earnedAt: daysAgo(1),
        metadata: { currentStreak: 7 },
      },
      {
        userId: mehdi.id,
        badgeId: communityBadge.id,
        earnedAt: daysAgo(2),
        metadata: { commentsPosted: 3 },
      },
    ],
  });

  const alicePost = await prisma.post.create({
    data: {
      authorId: alice.id,
      title: "Jour 8 : le cafe du matin est plus simple",
      content:
        "Je pensais que le cafe serait impossible sans cigarette. Finalement, changer de tasse et marcher apres m'aide beaucoup.",
      status: PostStatus.PUBLISHED,
      isPinned: true,
    },
  });

  const mehdiPost = await prisma.post.create({
    data: {
      authorId: mehdi.id,
      title: "Besoin d'idees pour l'apres-repas",
      content:
        "C'est mon moment le plus dur. Vous faites quoi dans les dix minutes qui suivent le diner ?",
      status: PostStatus.PUBLISHED,
    },
  });

  const claraComment = await prisma.comment.create({
    data: {
      postId: alicePost.id,
      authorId: clara.id,
      content:
        "Tres bon reflexe. Associer cafe et mouvement aide souvent a casser le rituel automatique.",
    },
  });

  await prisma.comment.create({
    data: {
      postId: mehdiPost.id,
      authorId: alice.id,
      content:
        "Je prepare une tisane avant de manger pour ne pas avoir a chercher quoi faire apres.",
    },
  });

  await prisma.like.createMany({
    data: [
      { userId: mehdi.id, postId: alicePost.id },
      { userId: clara.id, postId: alicePost.id },
      { userId: alice.id, postId: mehdiPost.id },
    ],
  });

  await prisma.report.create({
    data: {
      reporterId: alice.id,
      reportedUserId: mehdi.id,
      postId: mehdiPost.id,
      reason: ReportReason.OTHER,
      details: "Signalement de test pour verifier le workflow moderation.",
    },
  });

  await prisma.article.create({
    data: {
      authorId: admin.id,
      addictionId: tobacco.id,
      title: "Preparer ses premiers jours sans tabac",
      slug: "preparer-premiers-jours-sans-tabac",
      excerpt:
        "Quelques reperes simples pour anticiper les envies et installer un cadre rassurant.",
      content:
        "Les premiers jours sont plus faciles quand les declencheurs sont identifies. Preparez une reponse simple pour les moments les plus previsibles : pause, cafe, trajet, repas ou stress.",
      status: ArticleStatus.PUBLISHED,
      publishedAt: daysAgo(4),
    },
  });

  await prisma.message.createMany({
    data: [
      {
        senderId: alice.id,
        receiverId: clara.id,
        content:
          "Bonjour, j'aimerais comprendre comment mieux gerer les envies apres le cafe.",
        status: MessageStatus.READ,
        readAt: daysAgo(1),
        createdAt: daysAgo(2),
      },
      {
        senderId: clara.id,
        receiverId: alice.id,
        content:
          "Bonjour Alice, commence par noter le moment exact et prevoir une action courte de remplacement.",
        status: MessageStatus.SENT,
        createdAt: daysAgo(1),
      },
    ],
  });

  console.log("Seed AddictLess termine");
  console.log({
    addictions: [tobacco.slug, alcohol.slug, sugar.slug],
    users: [alice.email, mehdi.email, clara.email, admin.email],
    comment: claraComment.id,
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

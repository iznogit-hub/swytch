import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const leads = await prisma.liveIntentLead.count();
  const draftedLeads = await prisma.liveIntentLead.count({ where: { status: 'DRAFTED' } });
  const pseoPages = await prisma.pseoPage.count();
  const processedData = await prisma.processedData.count();

  console.log({ leads, draftedLeads, pseoPages, processedData });
}

main().catch(console.error).finally(() => prisma.$disconnect());

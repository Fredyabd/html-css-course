import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create products
  const products = await Promise.all([
    prisma.product.create({
      data: {
        name: 'Wireless Headphones',
        description: 'High-quality wireless headphones with noise cancellation',
        price: 199.99,
        imageUrl: '/placeholder.jpg'
      }
    }),
    prisma.product.create({
      data: {
        name: 'Smart Watch',
        description: 'Fitness tracking smartwatch with heart rate monitor',
        price: 299.99,
        imageUrl: '/placeholder.jpg'
      }
    }),
    prisma.product.create({
      data: {
        name: 'Laptop Stand',
        description: 'Ergonomic aluminum laptop stand for better posture',
        price: 49.99,
        imageUrl: '/placeholder.jpg'
      }
    }),
    prisma.product.create({
      data: {
        name: 'USB-C Hub',
        description: 'Multi-port USB-C hub with HDMI, USB, and Ethernet',
        price: 79.99,
        imageUrl: '/placeholder.jpg'
      }
    })
  ])

  // Create a poll
  const poll = await prisma.poll.create({
    data: {
      title: 'What\'s your favorite programming language?',
      description: 'Vote for your preferred programming language',
      options: {
        create: [
          { text: 'JavaScript' },
          { text: 'Python' },
          { text: 'TypeScript' },
          { text: 'Rust' }
        ]
      }
    },
    include: {
      options: true
    }
  })

  // Create some sample votes
  const users = await Promise.all([
    prisma.user.create({ data: { email: 'user1@example.com', name: 'User 1' } }),
    prisma.user.create({ data: { email: 'user2@example.com', name: 'User 2' } }),
    prisma.user.create({ data: { email: 'user3@example.com', name: 'User 3' } })
  ])

  // Add some votes
  await prisma.vote.createMany({
    data: [
      { userId: users[0].id, optionId: poll.options[0].id },
      { userId: users[1].id, optionId: poll.options[1].id },
      { userId: users[2].id, optionId: poll.options[0].id }
    ]
  })

  console.log('Database seeded successfully')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
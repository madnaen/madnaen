import { prisma } from '../src/lib/prisma'

async function seed() {
    console.log('🌱 Seeding database...')

    // Create sample thoughts
    const thoughts = [
        {
            content: "Kenapa kita lebih mudah memberikan nasihat ke orang lain dibanding mengikuti nasihat untuk diri sendiri?",
            category: "general",
            active: true
        },
        {
            content: "Playlist yang sama bisa terasa berbeda tergantung cuaca dan mood. Music is really a time machine.",
            category: "general",
            active: true
        },
        {
            content: "The best conversations happen when both people are genuinely curious about each other's perspectives.",
            category: "general",
            active: true
        },
        {
            content: "Kadang solusi terbaik adalah tidak melakukan apa-apa dan membiarkan waktu mengerjakan tugasnya.",
            category: "general",
            active: true
        },
        {
            content: "The only way to do great work is to love what you do.",
            author: "Steve Jobs",
            category: "quote",
            active: true,
            featured: true
        },
        {
            content: "Life is what happens to you while you're busy making other plans.",
            author: "John Lennon",
            category: "quote",
            active: true
        },
        {
            content: "The best way to find out if you can trust somebody is to trust them.",
            author: "Ernest Hemingway",
            category: "quote",
            active: true
        },
        {
            content: "What we think, we become.",
            author: "Buddha",
            category: "quote",
            active: true
        },
        {
            content: "Hidup adalah tentang menemukan keseimbangan antara ambisi dan kepuasan.",
            category: "philosophy",
            active: true
        },
        {
            content: "Kegagalan bukan lawan dari kesuksesan, tapi bagian dari prosesnya.",
            category: "philosophy",
            active: true
        },
        {
            content: "Authentic connections matter more than networking.",
            category: "philosophy",
            active: true
        },
        {
            content: "Growth happens when you're comfortable being uncomfortable.",
            category: "philosophy",
            active: true
        }
    ]

    console.log('📝 Creating thoughts...')
    for (const thought of thoughts) {
        await prisma.thought.create({
            data: thought
        })
    }

    // Create sample goals
    const goals = [
        {
            title: "Learn Advanced TypeScript",
            description: "Master advanced TypeScript concepts and patterns",
            category: "2025",
            priority: 5,
            completed: false
        },
        {
            title: "Build a SaaS Product",
            description: "Create and launch a profitable SaaS application",
            category: "2025",
            priority: 4,
            completed: false
        },
        {
            title: "Read 24 Books",
            description: "2 books per month throughout the year",
            category: "2025",
            priority: 3,
            completed: false
        },
        {
            title: "Exercise Regularly",
            description: "Maintain consistent workout routine",
            category: "personal",
            priority: 4,
            completed: false
        },
        {
            title: "Learn Piano",
            description: "Start learning piano and practice regularly",
            category: "personal",
            priority: 2,
            completed: false
        }
    ]

    console.log('🎯 Creating goals...')
    for (const goal of goals) {
        await prisma.goal.create({
            data: goal
        })
    }

    // Create sample recommendations
    const recommendations = [
        {
            title: "The Pragmatic Programmer",
            description: "Essential book for any developer. Practical advice that stands the test of time.",
            category: "book",
            rating: 5,
            featured: true,
            link: "https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/"
        },
        {
            title: "VS Code",
            description: "The best code editor with amazing extensions and customization.",
            category: "tool",
            rating: 5,
            featured: true
        },
        {
            title: "Interstellar",
            description: "A mind-bending sci-fi movie about love, time, and space.",
            category: "movie",
            rating: 5
        },
        {
            title: "Lo-fi Hip Hop",
            description: "Perfect background music for coding and focus.",
            category: "music",
            rating: 4
        }
    ]

    console.log('💡 Creating recommendations...')
    for (const rec of recommendations) {
        await prisma.recommendation.create({
            data: rec
        })
    }

    // Create sample interests
    const interests = [
        {
            name: "Web Development",
            description: "Building modern web applications with React, Next.js, and TypeScript",
            category: "skill",
            level: "advanced"
        },
        {
            name: "Music Production",
            description: "Creating beats and melodies in my spare time",
            category: "hobby",
            level: "intermediate"
        },
        {
            name: "Photography",
            description: "Capturing moments and exploring visual storytelling",
            category: "hobby",
            level: "beginner"
        },
        {
            name: "Machine Learning",
            description: "Learning about AI and data science",
            category: "learning",
            level: "beginner"
        }
    ]

    console.log('🎨 Creating interests...')
    for (const interest of interests) {
        await prisma.interest.create({
            data: interest
        })
    }

    // Create sample guest book entries
    const guestBookEntries = [
        {
            name: "John Doe",
            message: "Great portfolio! Love the design and the thoughtful content.",
            email: "john@example.com",
            approved: true
        },
        {
            name: "Jane Smith",
            message: "Your thoughts section is really inspiring. Keep up the great work!",
            approved: true
        },
        {
            name: "Alex Johnson",
            message: "Amazing work on the Spotify integration. How did you implement it?",
            website: "https://alexjohnson.dev",
            approved: true
        }
    ]

    console.log('📖 Creating guest book entries...')
    for (const entry of guestBookEntries) {
        await prisma.guestBook.create({
            data: entry
        })
    }

    console.log('✅ Seeding completed successfully!')
}

seed()
    .catch((e) => {
        console.error('❌ Seeding failed:', e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })

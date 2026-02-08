require('dotenv').config();

const {
  sequelize,
  User,
  Professional,
  DesignImage,
  Article,
  Review,
  Project
} = require('./models');

const seed = async () => {
  try {
    console.log('Connecting to database...');
    await sequelize.authenticate();
    console.log('Database connection established.');

    // Sync and force recreate tables
    console.log('Syncing database (this will drop existing tables)...');
    await sequelize.sync({ force: true });
    console.log('Database synced.');

    // Create demo users
    console.log('Creating users...');
    const users = await User.bulkCreate([
      {
        email: 'demo@suddeco.com',
        password: 'demo123',
        firstName: 'Demo',
        lastName: 'User',
        phone: '020 7123 0000',
        city: 'London',
        zipCode: 'SW1A 1AA',
        address: '123 Demo Street',
        companyName: 'Suddeco Demo',
        role: 'admin'
      },
      {
        email: 'john@example.com',
        password: 'demo123',
        firstName: 'John',
        lastName: 'Smith',
        phone: '020 7234 5678',
        city: 'Manchester',
        zipCode: 'M1 1AE',
        address: '45 High Street',
        companyName: 'Smith Enterprises',
        role: 'user'
      },
      {
        email: 'sarah@example.com',
        password: 'demo123',
        firstName: 'Sarah',
        lastName: 'Johnson',
        phone: '0161 456 7890',
        city: 'Birmingham',
        zipCode: 'B1 1AA',
        address: '78 Oak Avenue',
        role: 'user'
      }
    ], { individualHooks: true });
    console.log(`Created ${users.length} users`);

    // Create professionals
    console.log('Creating professionals...');
    const professionals = await Professional.bulkCreate([
      {
        name: 'Smith & Sons Builders',
        email: 'contact@smithbuilders.co.uk',
        phone: '020 7123 4567',
        website: 'https://smithbuilders.co.uk',
        category: 'builders',
        location: 'London',
        postcode: 'SW1A 1AA',
        description: 'Family-run building company with over 30 years of experience in residential and commercial construction across London.',
        keywords: ['builders', 'construction', 'renovation', 'extensions'],
        specialties: ['Home Extensions', 'Loft Conversions', 'Full Renovations'],
        rating: 4.8,
        review_count: 47,
        years_experience: 30,
        image_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400'
      },
      {
        name: 'Modern Interiors Studio',
        email: 'hello@moderninteriors.co.uk',
        phone: '020 7234 5678',
        website: 'https://moderninteriors.co.uk',
        category: 'interior_designers',
        location: 'Manchester',
        postcode: 'M1 1AE',
        description: 'Award-winning interior design studio specializing in contemporary residential and commercial spaces.',
        keywords: ['interior design', 'modern', 'contemporary', 'residential'],
        specialties: ['Residential Design', 'Commercial Spaces', 'Luxury Homes'],
        rating: 4.9,
        review_count: 63,
        years_experience: 15,
        image_url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400'
      },
      {
        name: 'Thompson Architecture',
        email: 'info@thompsonarch.co.uk',
        phone: '0161 456 7890',
        website: 'https://thompsonarch.co.uk',
        category: 'architects',
        location: 'Birmingham',
        postcode: 'B1 1AA',
        description: 'RIBA chartered architects creating innovative designs for homes and commercial properties since 1995.',
        keywords: ['architecture', 'RIBA', 'residential', 'commercial'],
        specialties: ['New Builds', 'Extensions', 'Listed Buildings'],
        rating: 4.7,
        review_count: 38,
        years_experience: 28,
        image_url: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=400'
      },
      {
        name: 'Kitchen Craft Designs',
        email: 'design@kitchencraft.co.uk',
        phone: '0121 789 0123',
        website: 'https://kitchencraft.co.uk',
        category: 'kitchen_designers',
        location: 'Leeds',
        postcode: 'LS1 1AA',
        description: 'Bespoke kitchen design and installation with premium appliances and expert craftsmanship.',
        keywords: ['kitchen', 'bespoke', 'design', 'installation'],
        specialties: ['Bespoke Kitchens', 'German Kitchens', 'Smart Kitchens'],
        rating: 4.6,
        review_count: 52,
        years_experience: 20,
        image_url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400'
      },
      {
        name: 'Green Gardens Landscaping',
        email: 'hello@greengardens.co.uk',
        phone: '0113 234 5678',
        website: 'https://greengardens.co.uk',
        category: 'garden_designers',
        location: 'Bristol',
        postcode: 'BS1 1AA',
        description: 'Creating beautiful outdoor spaces from intimate courtyard gardens to expansive estate landscapes.',
        keywords: ['landscaping', 'garden design', 'outdoor', 'planting'],
        specialties: ['Garden Design', 'Hard Landscaping', 'Planting Schemes'],
        rating: 4.8,
        review_count: 41,
        years_experience: 18,
        image_url: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400'
      },
      {
        name: 'Bright Spark Electricians',
        email: 'info@brightspark.co.uk',
        phone: '0117 345 6789',
        category: 'electricians',
        location: 'London',
        postcode: 'E1 6AN',
        description: 'NICEIC approved electricians providing domestic and commercial electrical services across London.',
        keywords: ['electrical', 'NICEIC', 'rewiring', 'installation'],
        specialties: ['Rewiring', 'Smart Home', 'EV Chargers'],
        rating: 4.5,
        review_count: 89,
        years_experience: 12,
        image_url: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400'
      },
      {
        name: 'Premier Plumbing Services',
        email: 'jobs@premierplumbing.co.uk',
        phone: '020 8123 4567',
        category: 'plumbers',
        location: 'London',
        postcode: 'NW1 1AA',
        description: 'Gas Safe registered plumbers for all heating, bathroom, and plumbing needs.',
        keywords: ['plumbing', 'heating', 'gas safe', 'bathroom'],
        specialties: ['Boiler Installation', 'Bathroom Fitting', 'Underfloor Heating'],
        rating: 4.4,
        review_count: 76,
        years_experience: 25,
        image_url: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400'
      },
      {
        name: 'Apex Roofing Solutions',
        email: 'enquiries@apexroofing.co.uk',
        phone: '0161 567 8901',
        category: 'roofers',
        location: 'Manchester',
        postcode: 'M2 2AA',
        description: 'Complete roofing services from repairs to full replacements with 20-year guarantees.',
        keywords: ['roofing', 'repairs', 'flat roofs', 'tiles'],
        specialties: ['Flat Roofs', 'Tile Replacement', 'Chimney Repairs'],
        rating: 4.7,
        review_count: 34,
        years_experience: 22,
        image_url: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=400'
      }
    ]);
    console.log(`Created ${professionals.length} professionals`);

    // Create design images
    console.log('Creating design images...');
    const designImages = await DesignImage.bulkCreate([
      {
        title: 'Modern Open Plan Kitchen',
        description: 'Sleek contemporary kitchen with island and integrated appliances',
        image_url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800',
        category: 'kitchen',
        style: 'modern',
        budget_range: '£££',
        size: 'large',
        primary_color: 'white',
        location: 'London',
        professional_id: professionals[3].id,
        professional_email: professionals[3].email
      },
      {
        title: 'Rustic Farmhouse Kitchen',
        description: 'Warm country-style kitchen with exposed beams and shaker cabinets',
        image_url: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800',
        category: 'kitchen',
        style: 'country',
        budget_range: '££',
        size: 'medium',
        primary_color: 'beige',
        location: 'Cotswolds'
      },
      {
        title: 'Minimalist Living Room',
        description: 'Clean lines and neutral palette for a calm living space',
        image_url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800',
        category: 'living_room',
        style: 'minimalist',
        budget_range: '££',
        size: 'medium',
        primary_color: 'grey',
        location: 'Manchester',
        professional_id: professionals[1].id,
        professional_email: professionals[1].email
      },
      {
        title: 'Victorian Bathroom Renovation',
        description: 'Classic Victorian-inspired bathroom with modern comforts',
        image_url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800',
        category: 'bathroom',
        style: 'victorian',
        budget_range: '£££',
        size: 'medium',
        primary_color: 'white',
        location: 'Bath'
      },
      {
        title: 'Contemporary Garden Design',
        description: 'Modern outdoor living space with deck and water feature',
        image_url: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800',
        category: 'garden',
        style: 'contemporary',
        budget_range: '££££',
        size: 'large',
        primary_color: 'green',
        location: 'Bristol',
        professional_id: professionals[4].id,
        professional_email: professionals[4].email
      },
      {
        title: 'Scandinavian Bedroom',
        description: 'Light and airy bedroom with natural materials',
        image_url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800',
        category: 'bedroom',
        style: 'scandinavian',
        budget_range: '££',
        size: 'medium',
        primary_color: 'white',
        location: 'Edinburgh'
      },
      {
        title: 'Industrial Loft Conversion',
        description: 'Exposed brick and steel in a stunning loft space',
        image_url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
        category: 'living_room',
        style: 'industrial',
        budget_range: '£££',
        size: 'expansive',
        primary_color: 'brown',
        location: 'London',
        professional_id: professionals[0].id,
        professional_email: professionals[0].email
      },
      {
        title: 'Compact Urban Kitchen',
        description: 'Clever storage solutions for a small city kitchen',
        image_url: 'https://images.unsplash.com/photo-1556909190-6a19c5f24b0f?w=800',
        category: 'small_kitchen',
        style: 'modern',
        budget_range: '£',
        size: 'compact',
        primary_color: 'blue',
        location: 'London'
      }
    ]);
    console.log(`Created ${designImages.length} design images`);

    // Create articles
    console.log('Creating articles...');
    const articles = await Article.bulkCreate([
      {
        title: 'How to Plan Your Kitchen Renovation',
        summary: 'A comprehensive guide to planning a successful kitchen renovation from start to finish.',
        content: `<h2>Planning Your Dream Kitchen</h2>
<p>A kitchen renovation is one of the most significant home improvements you can make. Here's how to plan it right.</p>
<h3>1. Set Your Budget</h3>
<p>Before you start dreaming about marble countertops, establish a realistic budget. A quality kitchen renovation typically costs between £10,000 and £50,000 depending on size and specification.</p>
<h3>2. Consider Your Layout</h3>
<p>The classic work triangle between sink, cooker, and refrigerator remains a solid principle. Think about how you use your kitchen and what layout would work best.</p>
<h3>3. Choose Your Style</h3>
<p>From sleek contemporary to warm traditional, your kitchen style should reflect your personality and complement the rest of your home.</p>`,
        category: 'Renovation',
        author: 'Kitchen Craft Designs',
        image_url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800',
        featured: true,
        read_time: 8,
        tags: ['kitchen', 'renovation', 'planning', 'budget']
      },
      {
        title: 'Finding the Right Builder for Your Extension',
        summary: 'Expert tips on how to find, vet, and hire the perfect builder for your home extension project.',
        content: `<h2>Choosing the Right Builder</h2>
<p>Your builder can make or break your extension project. Here's how to find the right one.</p>
<h3>Get Multiple Quotes</h3>
<p>Always get at least three detailed quotes. Be wary of prices that seem too good to be true.</p>
<h3>Check References</h3>
<p>Ask for references and actually call them. Visit completed projects if possible.</p>
<h3>Verify Credentials</h3>
<p>Ensure they have proper insurance, and check for membership of trade associations.</p>`,
        category: 'Tips',
        author: 'Smith & Sons Builders',
        image_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800',
        featured: true,
        read_time: 6,
        tags: ['builders', 'extension', 'hiring', 'tips']
      },
      {
        title: '2024 Interior Design Trends',
        summary: 'Discover the hottest interior design trends that are shaping homes this year.',
        content: `<h2>Top Design Trends for 2024</h2>
<p>This year brings exciting new directions in interior design. Here are the trends to watch.</p>
<h3>Warm Minimalism</h3>
<p>Clean lines meet cozy textures in this evolved take on minimalist design.</p>
<h3>Biophilic Design</h3>
<p>Bringing nature indoors continues to grow, with living walls and natural materials.</p>
<h3>Bold Colours</h3>
<p>After years of neutrals, bold accent colors are making a comeback.</p>`,
        category: 'Design',
        author: 'Modern Interiors Studio',
        image_url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800',
        featured: false,
        read_time: 5,
        tags: ['interior design', 'trends', '2024', 'style']
      },
      {
        title: 'Garden Design Ideas for Small Spaces',
        summary: 'Transform your compact outdoor space into a beautiful garden retreat.',
        content: `<h2>Making the Most of Small Gardens</h2>
<p>Even the smallest outdoor space can become a beautiful garden sanctuary.</p>
<h3>Vertical Gardening</h3>
<p>Use walls and fences for climbing plants and vertical planters to maximize growing space.</p>
<h3>Multi-functional Furniture</h3>
<p>Choose seating with built-in storage or tables that double as planters.</p>
<h3>Mirror Tricks</h3>
<p>Outdoor mirrors can make a small space feel twice as large.</p>`,
        category: 'Garden',
        author: 'Green Gardens Landscaping',
        image_url: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800',
        featured: false,
        read_time: 4,
        tags: ['garden', 'small spaces', 'landscaping', 'outdoor']
      }
    ]);
    console.log(`Created ${articles.length} articles`);

    // Create reviews
    console.log('Creating reviews...');
    const reviews = await Review.bulkCreate([
      {
        professional_id: professionals[0].id,
        rating: 5,
        title: 'Excellent work on our extension',
        comment: 'Smith & Sons did an amazing job on our kitchen extension. Professional, on time, and within budget.',
        reviewer_name: 'John Smith'
      },
      {
        professional_id: professionals[0].id,
        rating: 5,
        title: 'Highly recommend',
        comment: 'Great team, excellent communication throughout the project. Would use again.',
        reviewer_name: 'Sarah Johnson'
      },
      {
        professional_id: professionals[1].id,
        rating: 5,
        title: 'Transformed our home',
        comment: 'Modern Interiors completely transformed our living space. Their attention to detail is incredible.',
        reviewer_name: 'Emma Wilson'
      },
      {
        professional_id: professionals[3].id,
        rating: 4,
        title: 'Beautiful kitchen design',
        comment: 'Very happy with our new kitchen. The design process was smooth and the result is stunning.',
        reviewer_name: 'David Brown'
      }
    ]);
    console.log(`Created ${reviews.length} reviews`);

    // Create projects (linked to users via email in createdFor field)
    console.log('Creating projects...');
    const projects = await Project.bulkCreate([
      {
        name: 'Full Kitchen and Bathroom Renovation',
        description: 'Looking to completely renovate our kitchen and main bathroom. The kitchen is approximately 4m x 5m and we want a modern open plan design with an island. The bathroom needs new fixtures, tiling, and possibly underfloor heating.',
        status: 'new',
        address: '45 High Street',
        region: 'North West',
        specification: 'premium',
        totalCost: '£40,000 - £50,000',
        startDate: new Date('2025-02-01'),
        duration: 60,
        createdFrom: 'marketplace',
        createdFor: 'john@example.com',
        projectType: 'kitchen, bathroom',
        location: 'Manchester',
        zipCode: 'M1 1AE',
        city: 'Manchester',
        state: 'United Kingdom',
        lat: 53.4808,
        lng: -2.2426,
        buildingCategory: 1,
        propertyType: 1
      },
      {
        name: 'Single Storey Rear Extension',
        description: 'We are planning a single storey rear extension to create a larger kitchen-diner. The extension would be approximately 4m x 6m. We need help with architectural plans, planning permission, and construction.',
        status: 'new',
        address: '78 Oak Avenue',
        region: 'West Midlands',
        specification: 'standard',
        totalCost: '£55,000 - £75,000',
        startDate: new Date('2025-03-15'),
        duration: 90,
        createdFrom: 'marketplace',
        createdFor: 'sarah@example.com',
        projectType: 'extension',
        location: 'Birmingham',
        zipCode: 'B1 1AA',
        city: 'Birmingham',
        state: 'United Kingdom',
        lat: 52.4862,
        lng: -1.8904,
        buildingCategory: 1,
        propertyType: 2
      },
      {
        name: 'Complete Garden Redesign',
        description: 'Looking for a complete garden redesign for our 100sqm back garden. We want a modern low-maintenance design with a patio area, artificial lawn, and some raised planters. Also interested in outdoor lighting.',
        status: 'in_progress',
        address: '123 Demo Street',
        region: 'London',
        specification: 'standard',
        totalCost: '£20,000 - £30,000',
        startDate: new Date('2025-04-01'),
        duration: 30,
        createdFrom: 'marketplace',
        createdFor: 'demo@suddeco.com',
        projectType: 'garden',
        location: 'London',
        zipCode: 'SW1A 1AA',
        city: 'London',
        state: 'United Kingdom',
        lat: 51.5074,
        lng: -0.1278,
        buildingCategory: 1,
        propertyType: 1
      },
      {
        name: 'Living Room and Dining Room Makeover',
        description: 'Complete interior redesign of our living room and dining room. Looking for a contemporary Scandinavian style with new flooring, lighting, and furniture recommendations. Walls may need replastering.',
        status: 'new',
        address: '12 Victoria Road',
        region: 'North West',
        specification: 'premium',
        totalCost: '£10,000 - £20,000',
        startDate: new Date('2025-01-20'),
        duration: 21,
        createdFrom: 'marketplace',
        createdFor: 'john@example.com',
        projectType: 'interior_design',
        location: 'Manchester',
        zipCode: 'M2 3AA',
        city: 'Manchester',
        state: 'United Kingdom',
        lat: 53.4831,
        lng: -2.2441,
        buildingCategory: 1,
        propertyType: 3
      },
      {
        name: 'Full House Rewire and Boiler Replacement',
        description: 'Our 1970s house needs a complete electrical rewire and the boiler is 20 years old and needs replacing. Looking for Gas Safe and NICEIC registered professionals.',
        status: 'new',
        address: '34 Elm Close',
        region: 'West Midlands',
        specification: 'standard',
        totalCost: '£15,000 - £20,000',
        startDate: new Date('2025-02-15'),
        duration: 14,
        createdFrom: 'marketplace',
        createdFor: 'sarah@example.com',
        projectType: 'electrical, plumbing',
        location: 'Birmingham',
        zipCode: 'B2 4BB',
        city: 'Birmingham',
        state: 'United Kingdom',
        lat: 52.4774,
        lng: -1.8981,
        buildingCategory: 1,
        propertyType: 1
      },
      {
        name: 'Self-Build New Home Project',
        description: 'We have purchased a plot of land and are looking for a team to help us build our dream home. Approximately 200sqm, 4 bedrooms, modern eco-friendly design with solar panels and heat pump.',
        status: 'planning',
        address: 'Plot 5, Greenfield Lane',
        region: 'South East',
        specification: 'premium',
        totalCost: '£400,000 - £600,000',
        startDate: new Date('2025-06-01'),
        duration: 365,
        createdFrom: 'marketplace',
        createdFor: 'demo@suddeco.com',
        projectType: 'new_build',
        location: 'Oxford',
        zipCode: 'OX1 1AA',
        city: 'Oxford',
        state: 'United Kingdom',
        lat: 51.7520,
        lng: -1.2577,
        buildingCategory: 2,
        propertyType: 1
      },
      {
        name: 'Flat Roof Replacement',
        description: 'Our flat roof extension is leaking and needs complete replacement. Approximately 25sqm. Interested in EPDM rubber roofing with a 20-year guarantee.',
        status: 'urgent',
        address: '89 Park Lane',
        region: 'North West',
        specification: 'standard',
        totalCost: '£5,000 - £8,000',
        startDate: new Date('2025-01-10'),
        duration: 5,
        createdFrom: 'marketplace',
        createdFor: 'john@example.com',
        projectType: 'roofing',
        location: 'Manchester',
        zipCode: 'M3 5CC',
        city: 'Manchester',
        state: 'United Kingdom',
        lat: 53.4750,
        lng: -2.2500,
        buildingCategory: 1,
        propertyType: 2
      },
      {
        name: 'Luxury Ensuite Bathroom Installation',
        description: 'Converting a spare bedroom into a luxury ensuite bathroom. Looking for walk-in shower, freestanding bath, double vanity, and underfloor heating. Premium fixtures required.',
        status: 'new',
        address: '56 Queens Road',
        region: 'West Midlands',
        specification: 'luxury',
        totalCost: '£25,000 - £35,000',
        startDate: new Date('2025-03-01'),
        duration: 28,
        createdFrom: 'marketplace',
        createdFor: 'sarah@example.com',
        projectType: 'bathroom',
        location: 'Birmingham',
        zipCode: 'B3 2DD',
        city: 'Birmingham',
        state: 'United Kingdom',
        lat: 52.4800,
        lng: -1.9000,
        buildingCategory: 1,
        propertyType: 1
      }
    ]);
    console.log(`Created ${projects.length} projects`);

    console.log('\n Database seeded successfully!');
    console.log('\nDemo login credentials:');
    console.log('  Email: demo@suddeco.com');
    console.log('  Password: demo123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seed();

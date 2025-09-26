// Enhanced RecycleBuddy Data
window.recycleData = [
    {
        id: 'plastic_bottle',
        name: 'Plastic Bottle',
        category: 'recycle',
        disposal: 'Recycling Bin',
        description: 'Plastic bottles are highly recyclable. Rinse before disposal to avoid contamination.',
        upcycling: [
            {
                title: 'Self-Watering Plant Pot',
                description: 'Cut the top off and use as a mini greenhouse for seedlings.'
            },
            {
                title: 'Bird Feeder',
                description: 'Create holes for birds to access seeds hung from a tree.'
            },
            {
                title: 'Pencil Holder',
                description: 'Decorate and use to organize pens on your desk.'
            }
        ],
        notes: 'Check local recycling guidelines as some areas only accept certain plastic types.',
        alternativeNames: ['water bottle', 'soda bottle', 'PET bottle']
    },
    {
        id: 'orange_peel',
        name: 'Orange Peel',
        category: 'wet',
        disposal: 'Compost Bin',
        description: 'Orange peels are organic waste that break down quickly in compost.',
        upcycling: [
            {
                title: 'Citrus Cleaner',
                description: 'Soak in vinegar for 2 weeks to create a natural cleaning solution.'
            },
            {
                title: 'Potpourri',
                description: 'Dry and mix with spices for natural air freshener.'
            },
            {
                title: 'Candy',
                description: 'Candied orange peel makes a delicious treat.'
            }
        ],
        notes: 'Can be added directly to garden soil as a natural pest deterrent.',
        alternativeNames: ['citrus peel', 'fruit peel', 'orange skin']
    },
    {
        id: 'battery',
        name: 'Battery',
        category: 'hazard',
        disposal: 'Special Collection',
        description: 'Batteries contain hazardous materials and should never go in regular trash.',
        upcycling: [
            {
                title: 'Battery Tester',
                description: 'Use old batteries to test battery-powered devices before using new ones.'
            }
        ],
        notes: 'Many electronics stores offer battery recycling services.',
        alternativeNames: ['AA battery', 'AAA battery', 'alkaline battery']
    },
    {
        id: 'glass_bottle',
        name: 'Glass Bottle',
        category: 'recycle',
        disposal: 'Recycling Bin',
        description: 'Glass is 100% recyclable and can be reused endlessly without quality loss.',
        upcycling: [
            {
                title: 'Vase',
                description: 'Clean and use as a decorative vase for flowers.'
            },
            {
                title: 'Storage Jar',
                description: 'Use for storing dry goods like rice or pasta.'
            },
            {
                title: 'Lamp Base',
                description: 'Create a unique lamp with a bottle and lamp kit.'
            }
        ],
        notes: 'Remove lids and rinse thoroughly before recycling.',
        alternativeNames: ['wine bottle', 'beer bottle', 'glass container']
    },
    {
        id: 'newspaper',
        name: 'Newspaper',
        category: 'dry',
        disposal: 'Recycling Bin',
        description: 'Newspaper is easily recyclable and biodegradable.',
        upcycling: [
            {
                title: 'Gift Wrap',
                description: 'Use comics section for unique, eco-friendly gift wrapping.'
            },
            {
                title: 'Seed Starters',
                description: 'Fold into small pots for starting garden seeds.'
            },
            {
                title: 'Cleaning Cloth',
                description: 'Use for cleaning windows without leaving lint.'
            }
        ],
        notes: 'Keep dry as wet paper is harder to recycle.',
        alternativeNames: ['paper', 'newsprint', 'old newspaper']
    },
    {
        id: 'pizza_box',
        name: 'Pizza Box',
        category: 'dry',
        disposal: 'Recycling Bin if clean, Compost if greasy',
        description: 'Cardboard pizza boxes can be recycled if not contaminated with food.',
        upcycling: [
            {
                title: 'Compost Bin Liner',
                description: 'Line the bottom of compost bins to absorb moisture.'
            },
            {
                title: 'Drawer Organizer',
                description: 'Cut to size for organizing drawers and shelves.'
            }
        ],
        notes: 'If heavily greased, tear off clean parts for recycling and compost the rest.',
        alternativeNames: ['cardboard box', 'food container']
    },
    {
        id: 'coffee_grounds',
        name: 'Coffee Grounds',
        category: 'wet',
        disposal: 'Compost Bin',
        description: 'Coffee grounds are rich in nitrogen and great for composting.',
        upcycling: [
            {
                title: 'Garden Fertilizer',
                description: 'Sprinkle around acid-loving plants like roses and blueberries.'
            },
            {
                title: 'Natural Deodorizer',
                description: 'Place in fridge or freezer to absorb odors.'
            },
            {
                title: 'Body Scrub',
                description: 'Mix with coconut oil for an exfoliating scrub.'
            }
        ],
        notes: 'Use in moderation in compost as they can make soil too acidic.',
        alternativeNames: ['used coffee', 'coffee waste']
    },
    {
        id: 'plastic_bag',
        name: 'Plastic Bag',
        category: 'recycle',
        disposal: 'Special Collection',
        description: 'Plastic bags can tangle recycling machinery and require special handling.',
        upcycling: [
            {
                title: 'Trash Can Liner',
                description: 'Reuse as liners for small trash cans.'
            },
            {
                title: 'Packing Material',
                description: 'Use to protect fragile items when shipping.'
            },
            {
                title: 'Pet Waste Bags',
                description: 'Use for cleaning up after pets during walks.'
            }
        ],
        notes: 'Many grocery stores have plastic bag recycling bins.',
        alternativeNames: ['shopping bag', 'poly bag']
    },
    {
        id: 'egg_carton',
        name: 'Egg Carton',
        category: 'dry',
        disposal: 'Recycling Bin',
        description: 'Cardboard egg cartons are easily recyclable and compostable.',
        upcycling: [
            {
                title: 'Seed Starter',
                description: 'Perfect compartments for starting garden seeds.'
            },
            {
                title: 'Paint Palette',
                description: 'Use for holding different paint colors during art projects.'
            },
            {
                title: 'Jewelry Organizer',
                description: 'Store small earrings and rings in the compartments.'
            }
        ],
        notes: 'Styrofoam cartons are less eco-friendly and harder to recycle.',
        alternativeNames: ['egg container', 'egg box']
    },
    {
        id: 'wine_cork',
        name: 'Wine Cork',
        category: 'dry',
        disposal: 'Compost or Special Recycling',
        description: 'Natural corks are biodegradable while synthetic ones may be recyclable.',
        upcycling: [
            {
                title: 'Coasters',
                description: 'Glue together to create unique coasters.'
            },
            {
                title: 'Bulletin Board',
                description: 'Create a rustic bulletin board with many corks.'
            },
            {
                title: 'Plant Markers',
                description: 'Write plant names on corks and attach to sticks.'
            }
        ],
        notes: 'Check if local recycling accepts corks or look for specialty recyclers.',
        alternativeNames: ['bottle cork', 'wine stopper']
    },
    {
        id: 'aluminum_can',
        name: 'Aluminum Can',
        category: 'recycle',
        disposal: 'Recycling Bin',
        description: 'Aluminum is infinitely recyclable and highly valuable.',
        upcycling: [
            {
                title: 'Pencil Holder',
                description: 'Clean and decorate for desk organization.'
            },
            {
                title: 'Planters',
                description: 'Punch drainage holes and use for small plants.'
            },
            {
                title: 'Wind Chimes',
                description: 'Create musical wind chimes with multiple cans.'
            }
        ],
        notes: 'Rinse cans to avoid attracting pests to recycling bins.',
        alternativeNames: ['soda can', 'beer can', 'tin can']
    },
    {
        id: 'mobile_phone',
        name: 'Mobile Phone',
        category: 'ewaste',
        disposal: 'E-Waste Recycling',
        description: 'Phones contain valuable materials and hazardous components.',
        upcycling: [
            {
                title: 'Security Camera',
                description: 'Use old phones as DIY security cameras with apps.'
            },
            {
                title: 'Media Player',
                description: 'Dedicate to music or video streaming.'
            },
            {
                title: 'Donation',
                description: 'Many organizations refurbish phones for those in need.'
            }
        ],
        notes: 'Always wipe personal data before disposal or donation.',
        alternativeNames: ['cell phone', 'smartphone', 'old phone']
    }
];
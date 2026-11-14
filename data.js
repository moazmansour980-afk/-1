/**
 * بيانات قائمة الطعام للمطعم
 * يمكن تعديل الأسعار، الأصناف، السعرات، والصور من هذا الملف بسهولة
 */

const MENU_DATA = {
  restaurant: {
    name: "مطعم السفرة الأصيلة",
    tagline: "ألذ المأكولات الشعبية والمندي والمظبي بطعم أصيل",
    phone: "0512838840",
    whatsappNumber: "966512838840",
    taxNumber: "301124614000003",
    bankAccounts: [
      { bank: "مصرف الراجحي", iban: "SA0380000000000000000000", accountName: "مؤسسة المطعم التجارية" }
    ],
    currency: "ر.س"
  },

  featuredItems: [
    {
      id: "feat-1",
      name: "دجاج مظبي",
      category: "main-dishes",
      subcategory: "الدجاج",
      description: "دجاج مشوي على الحصى الطبيعي متبل بالخلطة الخاصة",
      price: 40,
      calories: 1760,
      portion: "حبة كاملة مع رز",
      image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80",
      fallbackImage: "images/madhbi.jpg",
      isPopular: true
    },
    {
      id: "feat-2",
      name: "دجاج مندي",
      category: "main-dishes",
      subcategory: "الدجاج",
      description: "دجاج مندي على الأصول مع رز بشاور فاخر",
      price: 20,
      calories: 1550,
      portion: "نصف دجاجة مع رز",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
      fallbackImage: "images/mandi.jpg",
      isPopular: true
    },
    {
      id: "feat-3",
      name: "دجاج شواية",
      category: "main-dishes",
      subcategory: "الدجاج",
      description: "دجاج شواية مقمر بتتبيلة سرية مميزة",
      price: 21,
      calories: 1700,
      portion: "نصف دجاجة مع رز",
      image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80",
      fallbackImage: "images/grilled-chicken.jpg",
      isPopular: true
    },
    {
      id: "feat-4",
      name: "دجاج مضغوط",
      category: "main-dishes",
      subcategory: "الدجاج",
      description: "مضغوط دجاج بلدي طازج غني بالنكهة",
      price: 21,
      calories: 1700,
      portion: "نصف دجاجة مع رز",
      image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80",
      fallbackImage: "images/madghoot.jpg",
      isPopular: true
    }
  ],

  categories: [
    {
      id: "main-dishes",
      title: "الأطباق الأساسية",
      badge: "وجبات شهية يومياً",
      subtitle: "دجاج ولحم وتيس طازج مع الرز الفاخر",
      subcategories: [
        {
          name: "الدجاج",
          items: [
            {
              id: "main-1",
              name: "دجاجة مقلوبة",
              description: "دجاج طازج مع الخضار المشكلة والرز الفاخر",
              price: 36,
              calories: 1750,
              portion: "حبة كاملة",
              image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/maqluba.jpg"
            },
            {
              id: "main-2",
              name: "دجاج مندي",
              description: "دجاج مندي بالتنور مع خيار رز بشاور أو شعبي",
              price: 20,
              calories: 1550,
              portion: "نصف دجاجة مع رز",
              options: [
                { name: "نصف دجاجة مع رز", price: 20 },
                { name: "حبة كاملة مع رز", price: 40 }
              ],
              image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/mandi.jpg"
            },
            {
              id: "main-3",
              name: "دجاج مظبي",
              description: "دجاج مشوي على الحصى الطبيعي مع الرز",
              price: 20,
              calories: 2156,
              portion: "نصف دجاجة مع رز",
              options: [
                { name: "نصف دجاجة مع رز", price: 20 },
                { name: "حبة كاملة مع رز", price: 40 }
              ],
              image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/madhbi.jpg"
            },
            {
              id: "main-4",
              name: "دجاج مضغوط",
              description: "دجاج مضغوط على أصوله ببهاراتنا الخاصة",
              price: 21,
              calories: 1700,
              portion: "نصف دجاجة مع رز",
              options: [
                { name: "نصف دجاجة مع رز", price: 21 },
                { name: "حبة كاملة مع رز", price: 42 }
              ],
              image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/madghoot.jpg"
            },
            {
              id: "main-5",
              name: "دجاج شواية",
              description: "دجاج شواية مقمر ومتبل بنكهة شهية",
              price: 21,
              calories: 1700,
              portion: "نصف دجاجة مع رز",
              options: [
                { name: "نصف دجاجة مع رز", price: 21 },
                { name: "حبة كاملة مع رز", price: 42 }
              ],
              image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/grilled-chicken.jpg"
            },
            {
              id: "main-6",
              name: "دجاج زربيان",
              description: "دجاج زربيان عدني مع البطاطس والبهارات العطرية",
              price: 21,
              calories: 1690,
              portion: "نصف دجاجة مع رز",
              options: [
                { name: "نصف دجاجة مع رز", price: 21 },
                { name: "حبة كاملة مع رز", price: 42 }
              ],
              image: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/zurbian.jpg"
            }
          ]
        },
        {
          name: "اللحم",
          items: [
            {
              id: "main-7",
              name: "نفر لحم مندي",
              description: "لحم بلدي طازج طري مطهو بالتنور مع الرز البشاور",
              price: 85,
              calories: 2167,
              portion: "نفر مع رز",
              image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/meat-mandi.jpg"
            },
            {
              id: "main-8",
              name: "برمة لحم",
              description: "لحم بلدي مطبوخ في الفخار مع المرق البلدي الفاخر",
              price: 57,
              calories: 1800,
              portion: "برمة مع مرق",
              image: "https://images.unsplash.com/photo-1547928576-a4a33237cbc3?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/bormah.jpg"
            }
          ]
        },
        {
          name: "التيس",
          items: [
            {
              id: "main-9",
              name: "تيس مخضر",
              description: "تيس بلدي مخضر ومتبل على الطريقة التقليدية الفاخرة",
              price: 1400,
              calories: 36324,
              portion: "تيس كامل (متوفر خيارات)",
              options: [
                { name: "تيس كامل مع رز", price: 1400 },
                { name: "نصف تيس مع رز", price: 700 },
                { name: "ربع تيس مع رز", price: 350 }
              ],
              image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/goat-makhdar.jpg"
            },
            {
              id: "main-10",
              name: "تيس حنيذ",
              description: "تيس حنيذ بلحم ذائب ونكهة المرخ الطبيعية",
              price: 1300,
              calories: 31331,
              portion: "تيس كامل (متوفر خيارات)",
              options: [
                { name: "تيس كامل مع رز", price: 1300 },
                { name: "نصف تيس مع رز", price: 650 },
                { name: "ربع تيس مع رز", price: 325 }
              ],
              image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/goat-haneeth.jpg"
            },
            {
              id: "main-11",
              name: "تيس مندي",
              description: "تيس مندي طازج بالتنور يقدم مع الرز البشاور",
              price: 1300,
              calories: 31331,
              portion: "تيس كامل (متوفر خيارات)",
              options: [
                { name: "تيس كامل مع رز", price: 1300 },
                { name: "نصف تيس مع رز", price: 650 },
                { name: "ربع تيس مع رز", price: 325 }
              ],
              image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/goat-mandi.jpg"
            }
          ]
        }
      ]
    },
    {
      id: "edamat",
      title: "الإدامات",
      badge: "تكتمل السفرة",
      subtitle: "أطباق تقليدية شهية مجهزة يومياً مع بهارات وخلطات خاصة",
      subcategories: [
        {
          name: "إدامات وأطباق جانبية",
          items: [
            {
              id: "edam-1",
              name: "ملوخية",
              description: "ملوخية طازجة خضراء بالطشة الخاصة",
              price: 8,
              calories: 120,
              portion: "طبق",
              image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/molokhia.jpg"
            },
            {
              id: "edam-2",
              name: "مكرونة",
              description: "مكرونة فرن شهية ومحمرة",
              price: 7,
              calories: 350,
              portion: "طبق",
              image: "https://images.unsplash.com/photo-1621996346565-e3d5d6281788?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/macaroni.jpg"
            },
            {
              id: "edam-3",
              name: "بامية",
              description: "بامية طازجة بالصلصة والبهارات اللذيذة",
              price: 7,
              calories: 125,
              portion: "طبق",
              image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/bamia.jpg"
            },
            {
              id: "edam-4",
              name: "ملوخية سادة صغيرة",
              description: "ملوخية طازجة حجم صغير",
              price: 7,
              calories: 80,
              portion: "طبق صغير",
              image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/molokhia-small.jpg"
            },
            {
              id: "edam-5",
              name: "قرصان",
              description: "قرصان بالخضار والمرق البلدي",
              price: 8,
              calories: 280,
              portion: "طبق",
              image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/ghorsan.jpg"
            },
            {
              id: "edam-6",
              name: "مشكل فرن",
              description: "خضار مشكلة طازجة ومحمرة بالفرن",
              price: 8,
              calories: 190,
              portion: "طبق",
              image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/moshakkal-forn.jpg"
            },
            {
              id: "edam-7",
              name: "مشكل جريش وقرصان",
              description: "مزيج تراثي لذيذ يجمع بين الجريش والقرصان",
              price: 8,
              calories: 310,
              portion: "طبق مشكل",
              image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/jareesh-ghorsan.jpg"
            },
            {
              id: "edam-8",
              name: "جريش",
              description: "جريش بلدي بالسمن واللبن على الأصول",
              price: 8,
              calories: 320,
              portion: "طبق",
              image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/jareesh.jpg"
            },
            {
              id: "edam-9",
              name: "مشكل خضار",
              description: "إيدام خضار مشكل طازج مع مرقة غنية",
              price: 7,
              calories: 180,
              portion: "طبق",
              image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/vegetables.jpg"
            }
          ]
        },
        {
          name: "شوربات",
          items: [
            {
              id: "soup-1",
              name: "شوربة لحم",
              description: "شوربة لحم بلدي دافئة وغنية بالبهارات",
              price: 8,
              calories: 150,
              portion: "وعاء",
              image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/meat-soup.jpg"
            },
            {
              id: "soup-2",
              name: "شوربة دجاج",
              description: "شوربة دجاج خفيفة وشهية",
              price: 5,
              calories: 110,
              portion: "وعاء",
              image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/chicken-soup.jpg"
            }
          ]
        },
        {
          name: "الحلى",
          items: [
            {
              id: "sweet-1",
              name: "كنافة بالقشطة",
              description: "كنافة مقرمشة طازجة محشوة بالقشطة البلدية الفاخرة",
              price: 8,
              calories: 420,
              portion: "قطعة",
              image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/kunafa.jpg"
            }
          ]
        }
      ]
    },
    {
      id: "drinks",
      title: "المشروبات",
      badge: "انتعاش بعد الوجبة",
      subtitle: "مشروبات باردة ومنعشة لتكمل وجبتك",
      subcategories: [
        {
          name: "المشروبات المنعشة",
          items: [
            {
              id: "drink-1",
              name: "زبادي",
              description: "علبة زبادي طازج",
              price: 2,
              calories: 100,
              portion: "علبة",
              image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/yogurt.jpg"
            },
            {
              id: "drink-2",
              name: "ماء",
              description: "مياه نقية باردة",
              price: 1.5,
              calories: 0,
              portion: "قارورة",
              image: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/water.jpg"
            },
            {
              id: "drink-3",
              name: "مشروبات غازية",
              description: "بيبسي، كولا، سفن اب، حمضيات",
              price: 3,
              calories: 150,
              portion: "علبة 330 مل",
              image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/soda.jpg"
            },
            {
              id: "drink-4",
              name: "منتجات ألبان",
              description: "لبن طازج أو حليب سعودي",
              price: 3,
              calories: 140,
              portion: "عبوة",
              image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/laban.jpg"
            }
          ]
        }
      ]
    },
    {
      id: "salads",
      title: "السلطات",
      badge: "إضافات مميزة",
      subtitle: "سلطات طازجة ومقبلات تفتح الشهية",
      subcategories: [
        {
          name: "السلطات والمقبلات",
          items: [
            {
              id: "salad-1",
              name: "سلطة حارة بلبن",
              description: "سقسقة شطة حارة باللبن على الطريقة الشعبية",
              price: 2,
              calories: 50,
              portion: "علبة",
              image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/spicy-salad-yogurt.jpg"
            },
            {
              id: "salad-2",
              name: "سلطة خضار",
              description: "خضار موسمية طازجة مقطعة مع ليمون وزيت زيتون",
              price: 5,
              calories: 70,
              portion: "طبق",
              image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/green-salad.jpg"
            },
            {
              id: "salad-3",
              name: "سلطة حارة عادية",
              description: "سلطة طماطم حارة بالكزبرة والفلفل الأخضر (شطة)",
              price: 1,
              calories: 30,
              portion: "علبة",
              image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/spicy-salad.jpg"
            },
            {
              id: "salad-4",
              name: "لبن بالخيار",
              description: "لبن رائب طازج مع قطع الخيار والنعناع",
              price: 6,
              calories: 80,
              portion: "طبق",
              image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/cucumber-yogurt.jpg"
            },
            {
              id: "salad-5",
              name: "طحينة",
              description: "طحينة سائلة متبلة بالليمون والكمون",
              price: 2,
              calories: 120,
              portion: "علبة",
              image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=600&q=80",
              fallbackImage: "images/tahini.jpg"
            }
          ]
        }
      ]
    }
  ]
};

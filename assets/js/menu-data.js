/**
 * شهرامان — بيانات قائمة الطعام
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *
 * تحديث البيانات:
 * لتحديث الأسعار والأصناف، عدّل MENU_ITEMS أدناه.
 * كل عنصر يجب أن يحتوي على:
 *   - name: اسم الطبق (عربي)
 *   - description: وصف الطبق
 *   - price: السعر بالريال (أو null إذا لم يتم تحديده)
 *   - image: مسار الصورة
 *   - featured: هل يظهر في قسم الأطباق المميزة (true/false)
 *   - placeholder: هل البيانات مؤكدة أم مؤقتة (true/false)
 *
 * مثال:
 *   { name: "دجاج الزبدة", description: "...", price: 45,
 *     image: "assets/img/dishes/butter-chicken.jpg",
 *     featured: true, placeholder: false }
 *
 * المصدر الأساسي: https://foodlee.io/home?q=6q2pA2pncerv31qtUZnR
 */

const MENU_CATEGORIES = [
  { id: "appetizers", label: "المقبلات" },
  { id: "chicken", label: "الدجاج" },
  { id: "meat", label: "اللحوم" },
  { id: "rice", label: "الأرز والبرياني" },
  { id: "bread", label: "الخبز" },
  { id: "drinks", label: "المشروبات" },
  { id: "desserts", label: "الحلويات" },
];

const MENU_ITEMS = {
  appetizers: [
    /* أضف المقبلات هنا */
  ],

  chicken: [
    {
      name: "دجاج الزبدة",
      category: "chicken",
      description: "قطع دجاج طرية في صلصة الطماطم والزبدة الهندية الغنية بالتوابل. يُقدّم مع الأرز أو الخبز.",
      price: null,
      image: "assets/img/svg/plate-butter-chicken.svg",
      featured: true,
      placeholder: true,
    },
    {
      name: "دجاج تندوري",
      category: "chicken",
      description: "دجاج متبل ومشوي على الطريقة الهندية التقليدية في فرن التندور. نكهة دخان وتوابل مميزة.",
      price: null,
      image: "assets/img/svg/plate-tandoori.svg",
      featured: true,
      placeholder: true,
    },
    {
      name: "دجاج تكة",
      category: "chicken",
      description: "مكعبات دجاج متبلة ومشوية على الفحم بنكهة التوابل الهندية. طرية من الداخل وهشة من الخارج.",
      price: null,
      image: "assets/img/svg/plate-tikka.svg",
      featured: true,
      placeholder: true,
    },
  ],

  meat: [
    /* أضف اللحوم هنا */
  ],

  rice: [
    {
      name: "برياني",
      category: "rice",
      description: "أرز بسمتي معطر بالتوابل والزعفران، يُحضّر على الطريقة الهندية الأصيلة. وجبة متكاملة بنكهة ممتازة.",
      price: null,
      image: "assets/img/svg/plate-biryani.svg",
      featured: true,
      placeholder: true,
    },
  ],

  bread: [
    {
      name: "خبز نان",
      category: "bread",
      description: "خبز هندي طري يُخبز في فرن التندور الحجري. مثالي للدهس بالأطباق الرئيسية.",
      price: null,
      image: "assets/img/svg/plate-naan.svg",
      featured: false,
      placeholder: true,
    },
  ],

  drinks: [
    /* أضف المشروبات هنا */
  ],

  desserts: [
    /* أضف الحلويات هنا */
  ],
};

/**
 * بيانات قائمة الطعام — شهرامان
 * -------------------------------------------------
 * ملاحظة مهمة: تعذّر الوصول التلقائي إلى قائمة Foodlee الرسمية
 * (https://foodlee.io/home?q=6q2pA2pncerv31qtUZnR) من بيئة التطوير الحالية،
 * لذلك تم الاكتفاء بالأصناف المؤكدة فقط دون اختلاق أي اسم أو سعر.
 * بمجرد توفر تصدير رسمي من Foodlee (أو صلاحية وصول)، حدّث المصفوفة أدناه:
 * أضف name / description / price لكل صنف، واستبدل placeholder: true بـ false.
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
  appetizers: [],
  chicken: [
    {
      name: "دجاج الزبدة",
      description: "قطع دجاج طرية في صلصة الطماطم والزبدة الهندية الغنية بالتوابل.",
      price: null,
      image: "assets/img/svg/plate-butter-chicken.svg",
      placeholder: true,
    },
    {
      name: "دجاج تندوري",
      description: "دجاج متبل ومشوي على الطريقة الهندية التقليدية في فرن التندور.",
      price: null,
      image: "assets/img/svg/plate-tandoori.svg",
      placeholder: true,
    },
    {
      name: "دجاج تكة",
      description: "مكعبات دجاج متبلة ومشوية على الفحم بنكهة التوابل الهندية.",
      price: null,
      image: "assets/img/svg/plate-tikka.svg",
      placeholder: true,
    },
  ],
  meat: [],
  rice: [
    {
      name: "برياني",
      description: "أرز بسمتي معطر بالتوابل والزعفران، يُحضّر على الطريقة الهندية الأصيلة.",
      price: null,
      image: "assets/img/svg/plate-biryani.svg",
      placeholder: true,
    },
  ],
  bread: [
    {
      name: "خبز نان",
      description: "خبز هندي طري يُخبز في فرن التندور الحجري.",
      price: null,
      image: "assets/img/svg/plate-naan.svg",
      placeholder: true,
    },
  ],
  drinks: [],
  desserts: [],
};

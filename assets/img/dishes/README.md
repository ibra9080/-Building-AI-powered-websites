# صور الأطباق — شهرامان

هذا المجلد مخصص لصور الأطباق الحقيقية للمطعم.

## البنية:
- `butter-chicken.jpg` — دجاج الزبدة
- `tandoori.jpg` — دجاج تندوري
- `tikka.jpg` — دجاج تكة
- `biryani.jpg` — برياني
- `naan.jpg` — خبز نان

## التعديل:
لاستبدال الصور:
1. أضف الصور الحقيقية في هذا المجلد
2. حدّث مسارات الصور في `assets/js/menu-data.js`:
   ```javascript
   image: "assets/img/dishes/butter-chicken.jpg"
   ```
3. حدّث flag الـ placeholder:
   ```javascript
   placeholder: false
   ```

## متطلبات الصور:
- الحجم الموصى به: 400×300px أو أكبر
- الصيغة: JPG أو WebP (مع fallback لـ JPG)
- الجودة: عالية (85-90% for JPG)
- الحجم: أقل من 200KB لكل صورة

## حول الصور الحالية:
الصور الموجودة حالياً هي رسوم توضيحية SVG مؤقتة.

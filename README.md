# product-cards

Адаптивная коллекция из четырёх карточек товаров на Next.js и Tailwind CSS.

## Запуск

```bash
npm install
npm run dev
```

Проверка production-сборки: `npm run build`.

## Реализация

- `data/products.ts` содержит типизированный массив из четырёх товаров.
- `components/ProductCard.tsx` получает товар через props, использует `next/image` с `width` и `height`, выводит название, описание, цену и кнопку.
- `app/page.tsx` выводит карточки через `.map()` с уникальным `key={product.id}`.
- Сетка: `grid-cols-1` на мобильных, `sm:grid-cols-2` с 640 px, `lg:grid-cols-4` с 1024 px. Промежутки заданы через `gap-5 sm:gap-6`, ширина ограничена `max-w-7xl` и отцентрирована `mx-auto`.
- Кнопка «смотреть всю коллекцию» использует `rounded-full`, `uppercase`, `transition-colors`, `hover:bg-blue-900`.
- В `public/images` находятся четыре локальных изображения товаров.

## Адаптивность

| Ширина | Колонок | Классы |
|---|---|---|
| 375 px | 1 | `grid-cols-1`, кнопка `w-full` |
| 768 px | 2 | `sm:grid-cols-2` |
| 1280 px | 4 | `lg:grid-cols-4` |

Проверено production-сборкой и запуском сервера: главная страница возвращает HTTP 200, все четыре изображения загружаются локально.

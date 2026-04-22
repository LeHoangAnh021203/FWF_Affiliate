# FWF Affiliate

Dự án Next.js cho chương trình Affiliate của Face Wash Fox.

## Công nghệ sử dụng

- **Next.js 14** - React framework với App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **ESLint** - Code linting

## Cấu trúc thư mục

```
src/
├── app/              # App Router (pages, layouts, routes)
│   ├── api/         # API routes
│   ├── layout.tsx   # Root layout
│   ├── page.tsx     # Home page
│   └── globals.css  # Global styles
├── components/      # React components
│   ├── ui/         # UI components (Button, Card, etc.)
│   └── layout/     # Layout components (Header, Footer)
├── lib/            # Utility functions
│   ├── api.ts      # API helpers
│   └── utils.ts    # General utilities
└── types/          # TypeScript type definitions
```

## Cài đặt

1. Cài đặt dependencies:
```bash
npm install
```

2. Chạy development server:
```bash
npm run dev
```

3. Mở [http://localhost:3000](http://localhost:3000) trong trình duyệt.

## Scripts

- `npm run dev` - Chạy development server
- `npm run build` - Build production
- `npm run start` - Chạy production server
- `npm run lint` - Chạy ESLint

## Tính năng

- ✅ Next.js 14 App Router
- ✅ TypeScript configuration
- ✅ Tailwind CSS setup
- ✅ Component structure
- ✅ API routes
- ✅ Error handling (error.tsx, not-found.tsx)
- ✅ Loading states (loading.tsx)
- ✅ Utility functions
- ✅ Type definitions

## Phát triển tiếp

Bạn có thể bắt đầu phát triển bằng cách:
1. Thêm các components mới vào `src/components/`
2. Tạo các pages mới trong `src/app/`
3. Thêm API routes trong `src/app/api/`
4. Mở rộng types trong `src/types/`


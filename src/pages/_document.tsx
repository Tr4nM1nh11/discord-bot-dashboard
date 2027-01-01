// pages/_document.js

import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  // Gắn dark mode ngay từ HTML trên server để không bị nháy màu sáng lúc tải trang
  return (
    <Html lang="en" data-theme="dark" style={{ colorScheme: 'dark' }}>
      <Head />
      <body className="chakra-ui-dark">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
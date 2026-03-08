
E:\Yapping X\Akun 1\TryLiquid\tryliquid-space\src\app\admin\page.tsx
   64:30  error    Error: Cannot access variable before it is declared

`fetchData` is accessed before it is declared, which prevents the earlier access from updating when this value changes over time.

E:\Yapping X\Akun 1\TryLiquid\tryliquid-space\src\app\admin\page.tsx:64:30
  62 |
  63 |     useEffect(() => {
> 64 |         if (isAuthenticated) fetchData();
     |                              ^^^^^^^^^ `fetchData` accessed before it is declared
  65 |     }, [isAuthenticated]);
  66 |
  67 |     async function handleLogin(e: React.FormEvent) {

E:\Yapping X\Akun 1\TryLiquid\tryliquid-space\src\app\admin\page.tsx:95:5
   93 |     }
   94 |
>  95 |     async function fetchData() {
      |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^
>  96 |         setLoading(true);
      | ^^^^^^^^^^^^^^^^^^^^^^^^^
>  97 |         try {
      GÇª
      | ^^^^^^^^^^^^^^^^^^^^^^^^^
> 114 |         setLoading(false);
      | ^^^^^^^^^^^^^^^^^^^^^^^^^
> 115 |     }
      | ^^^^^^ `fetchData` is declared here
  116 |
  117 |     function getEndpoint(): string {
  118 |         const map = { links: '/api/links', tools: '/api/tools', articles: '/api/articles' };  react-hooks/immutability
   65:8   warning  React Hook useEffect has a missing dependency: 'fetchData'. Either include it or remove the dependency array                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           react-hooks/exhaustive-deps
  111:18  warning  'err' is defined but never used                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        @typescript-eslint/no-unused-vars
  212:21  warning  Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                @next/next/no-img-element
  232:17  error    Do not use an `<a>` element to navigate to `/`. Use `<Link />` from `next/link` instead. See: https://nextjs.org/docs/messages/no-html-link-for-pages                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  @next/next/no-html-link-for-pages
  246:21  error    Do not use an `<a>` element to navigate to `/`. Use `<Link />` from `next/link` instead. See: https://nextjs.org/docs/messages/no-html-link-for-pages                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  @next/next/no-html-link-for-pages
  247:25  warning  Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                @next/next/no-img-element
  251:25  error    Do not use an `<a>` element to navigate to `/`. Use `<Link />` from `next/link` instead. See: https://nextjs.org/docs/messages/no-html-link-for-pages                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  @next/next/no-html-link-for-pages

E:\Yapping X\Akun 1\TryLiquid\tryliquid-space\src\app\api\articles\[id]\route.ts
  14:14  warning  'error' is defined but never used  @typescript-eslint/no-unused-vars
  27:14  warning  'error' is defined but never used  @typescript-eslint/no-unused-vars

E:\Yapping X\Akun 1\TryLiquid\tryliquid-space\src\app\api\articles\route.ts
   9:14  warning  'error' is defined but never used  @typescript-eslint/no-unused-vars
  22:14  warning  'error' is defined but never used  @typescript-eslint/no-unused-vars

E:\Yapping X\Akun 1\TryLiquid\tryliquid-space\src\app\api\links\[id]\route.ts
  14:14  warning  'error' is defined but never used  @typescript-eslint/no-unused-vars
  27:14  warning  'error' is defined but never used  @typescript-eslint/no-unused-vars

E:\Yapping X\Akun 1\TryLiquid\tryliquid-space\src\app\api\links\route.ts
   9:14  warning  'error' is defined but never used  @typescript-eslint/no-unused-vars
  22:14  warning  'error' is defined but never used  @typescript-eslint/no-unused-vars

E:\Yapping X\Akun 1\TryLiquid\tryliquid-space\src\app\api\tools\[id]\route.ts
  14:14  warning  'error' is defined but never used  @typescript-eslint/no-unused-vars
  27:14  warning  'error' is defined but never used  @typescript-eslint/no-unused-vars

E:\Yapping X\Akun 1\TryLiquid\tryliquid-space\src\app\api\tools\route.ts
   9:14  warning  'error' is defined but never used  @typescript-eslint/no-unused-vars
  22:14  warning  'error' is defined but never used  @typescript-eslint/no-unused-vars

E:\Yapping X\Akun 1\TryLiquid\tryliquid-space\src\app\page.tsx
    4:53  warning  'ItemType' is defined but never used                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          @typescript-eslint/no-unused-vars
   17:5   error    Error: Cannot access variable before it is declared

`fetchData` is accessed before it is declared, which prevents the earlier access from updating when this value changes over time.

E:\Yapping X\Akun 1\TryLiquid\tryliquid-space\src\app\page.tsx:17:5
  15 |
  16 |   useEffect(() => {
> 17 |     fetchData();
     |     ^^^^^^^^^ `fetchData` accessed before it is declared
  18 |   }, []);
  19 |
  20 |   async function fetchData() {

E:\Yapping X\Akun 1\TryLiquid\tryliquid-space\src\app\page.tsx:20:3
  18 |   }, []);
  19 |
> 20 |   async function fetchData() {
     |   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 21 |     setLoading(true);
     | ^^^^^^^^^^^^^^^^^^^^^
> 22 |     try {
     GÇª
     | ^^^^^^^^^^^^^^^^^^^^^
> 39 |     setLoading(false);
     | ^^^^^^^^^^^^^^^^^^^^^
> 40 |   }
     | ^^^^ `fetchData` is declared here
  41 |
  42 |   const tabs: { key: TabType; label: string; icon: string }[] = [
  43 |     { key: 'links', label: 'Official Links', icon: '=ƒöù' },  react-hooks/immutability
   53:11  error    Do not use an `<a>` element to navigate to `/`. Use `<Link />` from `next/link` instead. See: https://nextjs.org/docs/messages/no-html-link-for-pages                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         @next/next/no-html-link-for-pages
   54:13  warning  Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       @next/next/no-img-element
   84:9   warning  Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       @next/next/no-img-element
  159:27  warning  Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       @next/next/no-img-element
  192:27  warning  Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       @next/next/no-img-element

E:\Yapping X\Akun 1\TryLiquid\tryliquid-space\src\lib\auth.ts
  15:5  error  'activeTokens' is never reassigned. Use 'const' instead  prefer-const

G£û 28 problems (7 errors, 21 warnings)
  1 error and 0 warnings potentially fixable with the `--fix` option.


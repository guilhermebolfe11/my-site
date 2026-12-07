# MySite

## Busca e deploy na Vercel

- Mantenha `baseUrl` em `app/config.ts` apontando para o domínio público principal. Na Vercel, configure esse domínio como principal e redirecione domínios alternativos para ele.
- Após o deploy de produção, confirme que `https://guilhermebolfe.com.br/robots.txt` e `https://guilhermebolfe.com.br/sitemap.xml` estão acessíveis e apontam para o domínio principal.
- Adicione o domínio ao [Google Search Console](https://search.google.com/search-console), faça a verificação de propriedade e envie `https://guilhermebolfe.com.br/sitemap.xml` em **Sitemaps**. Use **Inspeção de URL** para verificar a página inicial e solicitar a indexação, se necessário.
- Adicione o site aos perfis profissionais, como LinkedIn e GitHub. A indexação e o posicionamento dependem do buscador e não são garantidos.
- O conteúdo é apresentado em português ou inglês conforme o idioma solicitado pelo navegador; os buscadores podem indexar a versão que receberem.

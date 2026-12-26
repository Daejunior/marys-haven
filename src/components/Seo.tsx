import { Helmet } from 'react-helmet-async';

type Props = {
  title: string;
  description?: string;
  image?: string;
  path?: string;
  type?: 'website' | 'article';
};

export default function Seo({ title, description, image, path, type = 'website' }: Props) {
  const fullTitle = `${title} — Mary's Haven of Hope International Foundation`;
  const url = `https://maryshavenofhope.org${path ?? ''}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      {image && <meta property="og:image" content={image} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      {image && <meta name="twitter:image" content={image} />}
    </Helmet>
  );
}
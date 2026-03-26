import { Metadata, ResolvingMetadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const headersList = await headers();
  const title = "Some specific page title";
  const description = "The React Framework for the Web";
  const image = "/images/og-image.png";
  const baseUrl = "https://example.com";

  const fullpath = baseUrl + (headersList.get("x-pathname") || "/");

  return {
    // <title>
    //   {plainify(meta_title ? meta_title : title ? title : config.site.title)}
    // </title>
    title,
    // <meta
    //   name="description"
    //   content={plainify(description ? description : meta_description)}
    // />
    description,
    // <meta name="author" content={meta_author} />
    authors: [{ name: "Author Name" }],
    // {noindex && <meta name="robots" content="noindex,nofollow" />}
    robots: {
      index: false,
      follow: true,
    },
    // <link rel="canonical" href="https://example.com/canonical-url" itemProp="url" />
    alternates: {
      canonical: fullpath,
    },
    openGraph: {
      // <meta
      //   property="og:title"
      //   content={plainify(
      //     meta_title ? meta_title : title ? title : config.site.title,
      //   )}
      // />
      title,
      // <meta
      //   property="og:description"
      //   content={plainify(description ? description : meta_description)}
      // />
      description,
      // <meta property="og:type" content="website" />
      type: "website",
      // <meta
      //   property="og:url"
      //   content={`${base_url}/${pathname.replace("/", "")}`}
      // />
      url: `${baseUrl}/some-page`,
      // <meta
      //   property="og:image"
      //   content={`${base_url}${image ? image : meta_image}`}
      // />
      images: [
        {
          url: `${baseUrl}${image}`,
        },
      ],
    },
    twitter: {
      // <meta name="twitter:card" content="summary_large_image" />
      card: "summary_large_image",
      // <meta
      //   name="twitter:title"
      //   content={plainify(
      //     meta_title ? meta_title : title ? title : config.site.title,
      //   )}
      // />
      title,
      // <meta
      //   name="twitter:description"
      //   content={plainify(description ? description : meta_description)}
      // />
      description,
      // <meta
      //   name="twitter:image"
      //   content={`${base_url}${image ? image : meta_image}`}
      // />
      images: [`${baseUrl}${image}`],
    },
  };
}

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
      </main>
    </div>
  );
}

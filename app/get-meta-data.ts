// import type { Metadata } from "next";

// export const getMetaData = ({
//   title,
//   meta_title,
//   image,
//   description,
//   canonical,
//   noindex,
//   pathname,
// }: {
//   title?: string;
//   meta_title?: string;
//   image?: string;
//   description?: string;
//   canonical?: string;
//   noindex?: boolean;
//   pathname?: string;
// }): Metadata => {
//   const baseUrl = "https://example.com";
//   const metaObject: Metadata = {
//     title: plainify(
//       meta_title ? meta_title : title ? title : config.site.title,
//     ),
//     description: plainify(description ? description : meta_description),
//     openGraph: {
//       title:plainify(meta_title ? meta_title : title ? title : config.site.title,
//       description:plainify(description ? description : meta_description),
//       type: "website",
//       url: `${base_url}/${pathname.replace("/", "")}`,
//       images: [
//         {
//           url: `${base_url}${image ? image : meta_image}`,
//         },
//       ],
//     },
//     twitter: {
//       card: "summary_large_image",
//       title:plainify(meta_title ? meta_title : title ? title : config.site.title),
//       description:plainify(description ? description : meta_description),
//       images: [`${base_url}${image ? image : meta_image}`],
//     }
//   };

//   if(noindex) {
//     metaObject.robots = {
//       index: false,
//       follow: false,
//     }
//   }

//   if(canonical) {
//     metaObject.alternates = {
//       canonical: `${baseUrl}${canonical}`,
//     }
//   }

//   return metaObject;
// };

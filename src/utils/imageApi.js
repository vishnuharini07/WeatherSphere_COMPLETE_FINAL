export async function getPlaceImage(
  location
) {

  if (!location?.name) {
    return null;
  }

  const name =
    location.name;

  const state =
    location.admin1 || "";

  const country =
    location.country || "";


  const searches = [

    `${name} ${state} ${country}`,

    `${name} ${country}`,

    name

  ];


  for (
    const searchText of searches
  ) {

    try {

      const url =
        "https://commons.wikimedia.org/w/api.php" +
        "?action=query" +
        "&generator=search" +
        `&gsrsearch=${encodeURIComponent(
          searchText
        )}` +
        "&gsrnamespace=6" +
        "&gsrlimit=50" +
        "&prop=imageinfo" +
        "&iiprop=url|mime" +
        "&iiurlwidth=1400" +
        "&format=json" +
        "&origin=*";


      const response =
        await fetch(url);


      if (!response.ok) {
        continue;
      }


      const data =
        await response.json();


      const pages =
        data.query?.pages;


      if (!pages) {
        continue;
      }


      for (
        const page of Object.values(
          pages
        )
      ) {

        const info =
          page.imageinfo?.[0];


        if (!info) {
          continue;
        }


        const imageUrl =
          info.thumburl ||
          info.url;


        const mime =
          info.mime || "";


        if (
          !imageUrl ||
          !mime.startsWith(
            "image/"
          )
        ) {
          continue;
        }


        return {

          url: imageUrl,

          title:
            (page.title || "")
              .replace(
                /^File:/,
                ""
              )
              .replace(
                /\.[^/.]+$/,
                ""
              )

        };
      }

    } catch (error) {

      console.error(
        "Wikimedia error:",
        error
      );

    }
  }


  // Wikipedia fallback

  try {

    const response =
      await fetch(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
          name
        )}`
      );


    if (response.ok) {

      const data =
        await response.json();


      if (
        data.thumbnail?.source
      ) {

        return {

          url:
            data.originalimage?.source ||
            data.thumbnail.source,

          title:
            data.title ||
            name

        };
      }
    }

  } catch (error) {

    console.error(
      "Wikipedia image error:",
      error
    );
  }


  return null;
}
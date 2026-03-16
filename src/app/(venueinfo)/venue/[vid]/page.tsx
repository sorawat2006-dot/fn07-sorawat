type VenueDetail = {
  vid: string;
  name: string;
  image: string;
};

const venueData = new Map<string, VenueDetail>([
  [
    "001",
    {
      vid: "001",
      name: "The Bloom Pavilion",
      image: "/img/bloom.jpg",
    },
  ],
  [
    "002",
    {
      vid: "002",
      name: "Spark Space",
      image: "/img/sparkspace.jpg",
    },
  ],
  [
    "003",
    {
      vid: "003",
      name: "The Grand Table",
      image: "/img/grandtable.jpg",
    },
  ],
]);

export default function VenueDetailPage({
  params,
}: {
  params?: { vid?: string };
}) {
  const vid = params?.vid || "001";
  const venue = venueData.get(vid) || venueData.get("001");

  return (
    <main className="p-5">
      <h1 className="text-2xl font-bold">{venue!.name}</h1>
      <img src={venue!.image} alt={venue!.name} className="mt-4 w-[500px]" />
    </main>
  );
}
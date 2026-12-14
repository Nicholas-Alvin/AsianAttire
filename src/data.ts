export interface Entry {
  id: number;
  name: string;
  country: string;
  images: string[];
}

const countries = ["Japan", "India", "China", "Korea", "Vietnam", "Nepal", "Thailand", "Indonesia", "Bhutan", "Laos", "Mongolia", "Taiwan"];

export const entries: Entry[] = countries.map((country, i) => ({
  id: i,
  name: `Item Name ${i + 1}`,
  country,
  images: ["#d9d9d9", "#c9d6c5", "#d6cfc2", "#c5ced6"].map((c, k) => `${c}|PlaceHolder Image ${k + 1}`),
}));

export const lorem =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum condimentum ullamcorper nunc in lobortis. Praesent blandit felis eu magna pellentesque ultricies. Suspendisse pulvinar venenatis pulvinar. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Aliquam porta orci leo, at ultrices massa vehicula id. Etiam varius ornare risus vel vulputate. Sed aliquet molestie pretium. Ut at metus in metus mollis ultrices. Phasellus ultrices dolor vitae libero tristique cursus vitae id massa. Nunc feugiat rutrum diam, eu mattis neque venenatis ut.";

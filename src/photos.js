// Put 1.jpg, 2.jpg ... in public/photos. Missing ones are skipped. Edit captions here.
const captions = ['A moment worth remembering.', 'Little moments, beautiful memories.', 'Some memories deserve to last forever.', 'And the story continues...']
export default Array.from({ length: 12 }, (_, i) => ({ src: `/photos/${i + 1}.jpg`, caption: captions[i % 4] }))

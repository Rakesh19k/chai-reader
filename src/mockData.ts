/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Book } from './types';
import bookCover from './assets/book-cover.png';
import bookAuthor from './assets/book-author.png';
import poster1 from './assets/poster1.png';
import poster2 from './assets/poster2.png';
import poster3 from './assets/poster3.png';
import poster4 from './assets/poster4.png';
import poster5 from './assets/poster5.png';
import avatar from './assets/avatar.png';

export const MOCK_BOOK: Book = {
  id: '1',
  title: 'Death before Breakfast',
  author: 'ZeeverseVault',
  description: 'A clash of armies, a battle of gods, and the rage of a hero fuel this epic tale of war. When a leader\'s pride ignites a conflict, the greatest warrior withdraws, leaving his comrades to face devastating losses. Explore a world of mighty heroes and bitter rivalries, where courage and honor are tested by fate. Witness the brutal dance of battle, the clash of bronze, and the complex ties that bind even enemies. Can a prophecy alter the course of war, or is destiny set in stone?',
  coverImage: bookCover,
  categories: ['Classic', 'Books to read', 'Historical Fiction', 'Thriller'],
  publisher: 'Ailaysa',
  publicationDate: '21 December 2025',
  language: 'English',
  printLength: 150,
  rating: 4.8,
  isFavorite: true,
  authorInfo: {
    name: 'J.K Rowling',
    image: bookAuthor,
    description: 'British author best known for creating the Harry Potter series, one of the most popular and influential fantasy stories in the world. British author best known for creating the Harry Potter series, one of the most popular and influential fantasy stories in the world.'
  },
  reviews: [
    {
      id: 'r1',
      userName: 'Vinuja',
      userImage: avatar,
      comment: 'British author best known for creating the Harry Potter series, one of the most popular and influential fantasy stories in the world. British author best known for creating the Harry Potter series.',
      rating: 5
    },
    {
      id: 'r2',
      userName: 'Vinuja',
      userImage: avatar,
      comment: 'British author best known for creating the Harry Potter series, one of the most popular and influential fantasy stories in the world. British author best known for creating the Harry Potter series.',
      rating: 4
    }
  ]
};

export const SIMILAR_BOOKS: Partial<Book>[] = [
  {
    id: 's1',
    title: 'The Psychology of Money',
    author: 'Morgan Housel ',
    coverImage: poster1,
  },
  {
    id: 's2',
    title: 'The Psychology of Money',
    author: 'Morgan Housel ',
    coverImage: poster2,
  },
  {
    id: 's3',
    title: 'The Psychology of Money',
    author: 'Morgan Housel ',
    coverImage: poster3,
  },
  {
    id: 's4',
    title: 'The Psychology of Money',
    author: 'Morgan Housel ',
    coverImage: poster4,
  },
  {
    id: 's5',
    title: 'The Psychology of Money',
    author: 'Morgan Housel ',
    coverImage: poster5,
  }
];

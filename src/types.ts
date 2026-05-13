/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  coverImage: string;
  categories: string[];
  publisher: string;
  publicationDate: string;
  language: string;
  printLength: number;
  rating: number;
  isFavorite: boolean;
  authorInfo: Author;
  reviews: Review[];
}

export interface Author {
  name: string;
  image: string;
  description: string;
}

export interface Review {
  id: string;
  userName: string;
  userImage: string;
  comment: string;
  rating: number;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
}

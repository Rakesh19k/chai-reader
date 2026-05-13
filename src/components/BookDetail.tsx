/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Heart, ChevronDown, Star, ChevronRight } from 'lucide-react';
import { Book, Review } from '../types';

interface BookDetailProps {
  book: Book;
  similarBooks: Partial<Book>[];
}

export default function BookDetail({ book, similarBooks }: BookDetailProps) {
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);
  const [isAuthorExpanded, setIsAuthorExpanded] = useState(false);
  const [similarFavorites, setSimilarFavorites] = useState<Record<string, boolean>>({});

  return (
    <div className="max-w-6xl mx-auto py-8 lg:py-12 px-6">
      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-12 items-start">
        {/* Book Cover and Actions */}
        <div className="flex flex-col gap-6">
          <div className="aspect-[3/4.5] w-full rounded-3xl overflow-hidden shadow-2xl shadow-gray-200 border border-gray-100 bg-gray-50">
            <img 
              src={book.coverImage} 
              alt={book.title} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button className="btn-secondary flex items-center border-black justify-center text-base py-3">Read</button>
            <button className="btn-primary flex items-center justify-center text-base py-3">Chat Now</button>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl lg:text-4xl font-bold tracking-tight text-gray-900">{book.title}</h1>
              <p className="text-lg text-gray-500">Written by : <span className="text-black font-semibold">{book.author}</span></p>
            </div>
            <button className="p-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all active:scale-95">
              <Heart className={`w-6 h-6 ${book.isFavorite ? 'fill-black text-black' : 'text-gray-400'}`} />
            </button>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {book.categories.map((cat, idx) => (
              <span key={idx} className="px-5 py-2 rounded-xl text-xs font-medium bg-[#A3DFFF] text-[#1A1A1C] hover:bg-[#d0e4ff] transition-colors cursor-default">
                {cat}
              </span>
            ))}
          </div>

          {/* About Section */}
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold">About the Book</h2>
            <div className="relative">
              <p className={`text-gray-500 leading-relaxed ${!isAboutExpanded && 'line-clamp-4'}`}>
                {book.description}
              </p>
              <button 
                onClick={() => setIsAboutExpanded(!isAboutExpanded)}
                className="mt-2 text-[#184978] text-xs flex items-center gap-1 hover:underline"
              >
                Read more <ChevronDown className={`w-4 h-4 transition-transform ${isAboutExpanded ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold">Product Details</h2>
            <DetailRow label="Publisher" value={book.publisher} />
            <DetailRow label="Publication date" value={book.publicationDate} />
            <DetailRow label="Language" value={book.language} />
            <DetailRow label="Print length" value={`${book.printLength} pages`} />
          </div>

          {/* Author Section */}
          <div className="flex flex-col gap-4 border-t border-gray-100 pt-8 mt-4">
            <h2 className="text-2xl font-bold">About the Author</h2>
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-gray-100 border border-gray-100">
                <img src={book.authorInfo.image} alt={book.authorInfo.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold text-[#4626A6]">{book.authorInfo.name}</h3>
                <div className="relative">
                  <p className={`text-gray-500 leading-relaxed text-sm ${!isAuthorExpanded && 'line-clamp-2'}`}>
                    {book.authorInfo.description}
                  </p>
                  <button 
                    onClick={() => setIsAuthorExpanded(!isAuthorExpanded)}
                    className="mt-2 text-[#184978] text-xs flex items-center gap-1 hover:underline"
                  >
                    Read more <ChevronDown className={`w-3 h-3 transition-transform ${isAuthorExpanded ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="flex flex-col gap-6 border-t border-gray-100 pt-8 mt-4">
            <h2 className="text-2xl font-bold">Reviews</h2>
            <div className="flex flex-col gap-8">
              {book.reviews.map((review) => (
                <div key={review.id} className="flex gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-gray-100">
                    <img src={review.userImage} alt={review.userName} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 className="font-bold text-gray-900">{review.userName}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{review.comment}</p>
                    <div className="flex gap-0.5">
                       {[...Array(5)].map((_, i) => (
                         <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                       ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Similar Books Section */}
          <div className="flex flex-col gap-6 border-t border-gray-100 pt-8 mt-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">You might also like</h2>
              <button className="text-blue-600 text-sm font-semibold flex items-center gap-1 hover:underline">
                View all <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="-mx-6 min-w-0 px-6 lg:mx-0 lg:px-0">
              <div className="flex w-full max-w-full min-w-0 gap-4 overflow-x-auto pb-2 scroll-smooth snap-x snap-mandatory overscroll-x-contain [-webkit-overflow-scrolling:touch] scrollbar-thin touch-pan-x">
                {similarBooks.map((item) => {
                  const id = item.id!;
                  const isSimilarFav = similarFavorites[id] ?? item.isFavorite ?? false;
                  return (
                    <div
                      key={id}
                      className="group flex w-[163px] shrink-0 snap-start cursor-pointer flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-2.5 shadow-sm transition-shadow duration-300 hover:shadow-md"
                    >
                      <div className="relative aspect-3/4 overflow-hidden rounded-xl bg-gray-50">
                        <img src={item.coverImage} alt={item.title} className="h-full w-full object-cover" />
                        <button
                          type="button"
                          aria-pressed={isSimilarFav}
                          aria-label={isSimilarFav ? 'Remove from favorites' : 'Add to favorites'}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSimilarFavorites((prev) => ({
                              ...prev,
                              [id]: !(prev[id] ?? item.isFavorite ?? false),
                            }));
                          }}
                          className="absolute right-1.5 top-1.5 flex h-8 w-8 items-center justify-center rounded-md bg-white transition-transform hover:scale-105 active:scale-95"
                        >
                          <Heart
                            className={`h-4 w-4 text-red-500 ${isSimilarFav ? 'fill-red-500' : 'fill-transparent'}`}
                          />
                        </button>
                      </div>
                      <div className="flex min-h-0 flex-col gap-1 px-0.5 pt-1">
                        <h4 className="line-clamp-2 font-sans text-xs font-medium leading-snug tracking-tight text-gray-900">
                          {item.title}
                        </h4>
                        <p className="line-clamp-1 font-sans text-xs font-normal text-[#0066FF]">
                          {item.author}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <span className="text-gray-900 font-bold min-w-[140px] whitespace-nowrap">{label} :</span>
      <span className="text-gray-500">{value}</span>
    </div>
  );
}

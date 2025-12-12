import React from 'react';
import Head from 'next/head';
import { ScrollingGallery } from '../components/gallery';

const GalleryDemo = () => {
  return (
    <>
      <Head>
        <title>Gallery Demo - BT Academy</title>
        <meta name="description" content="Demo gallery ảnh cho BT Academy với hiệu ứng cuộn ngang" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="/styles/gallery.css" />
      </Head>

      <main className="min-h-screen bg-gray-50">
    

        {/* Gallery Section */}
        <ScrollingGallery />

     
      </main>
    </>
  );
};

export default GalleryDemo;

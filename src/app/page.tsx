"use client"

import { Modal } from "@/components/Modal";
import { PhotoItem } from "@/components/PhotoItem";
import { photolist } from "@/data/photoList";
import { useState } from "react";

export default function Home() {

  const [showModal, setShowModal] = useState(false)
  const [imageOfModal, setImageOfModal] = useState('')


  const openModal = (id: number) => {
    const photo = photolist.find(item => item.id === id)
    if (photo) {
      setImageOfModal(photo.url)
      setShowModal(true)
    }
  }

  const closeModal = () => {
    setShowModal(false)
  }

  return (
    <div className="mx-2">
      <h1 className="text-center text-3xl font-bold my-10">Minhas Fotos</h1>
      <section className="container max-w-5xl mx-auto grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {photolist.map((item, index) => (
          <PhotoItem 
            key={item.id}
            photo={item}
            onClick={() => openModal(item.id)}
          />
        ))}
      </section>

        {showModal &&
          <Modal image={imageOfModal} closeModal={closeModal} />
        }
    </div>
  )
}

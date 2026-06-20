import UploadForm from '@/components/UploadForm'
import React from 'react'

const page = () => {
  return (
    <main className="wrapper container">
      <div className="mx-auto max-w-180 space-y-10">
        <section className="flex flex-col items-center gap-5">
          <h2 className="page-title-xl">Add a New Book</h2>
          <p className="subtitle">Upload a pdf to generative an interactive reading experience</p>
        </section>

        <UploadForm />
      </div>
    </main>
  )
}

export default page
import React from 'react'

const FailedTask = ({data}) => {
  return (
    <div className="text-white flex-shrink-0 h-full w-[300px] rounded-xl bg-pink-500">
      <div className="flex items-center justify-between mt-1 p-2.5 font-medium">
        <h3 className="bg-red-600 px-4 py-1 rounded text-sm">{data?.category}</h3>
        <h4>{data?.date}</h4>
      </div>
      <h2 className="mt-5 mx-3 text-2xl font-semibold">{data?.title}</h2>
      <p className="text-sm mt-2 mx-3">{data?.description}</p>
      <div className="mt-4 mx-2.5 bg-pink-700 text-center py-1 rounded text-sm font-semibold">Failed</div>
    </div>
  )
}

export default FailedTask

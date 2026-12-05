import { ShimmerBadge,ShimmerTitle,ShimmerCircularImage,ShimmerThumbnail, ShimmerText } from "react-shimmer-effects"

const ShadowVideo = () => {
  return (
    <div className="flex-1 ">
      <div className="flex gap-2" ><ShimmerBadge width={120}/>
      <ShimmerBadge width={120}/>
      <ShimmerBadge width={120}/>
      <ShimmerBadge width={120}/></div>
{/* video component this is not dynamic yet*/}
      <div className="max-w-102">
          <ShimmerThumbnail width={408} height={230} rounded/>
          <div className="flex gap-3">
               <ShimmerCircularImage size={40}/>
               <div className="min-w-0 flex-1">
                    <ShimmerTitle line={1} gap={10} variant="primary"/>
                    <ShimmerText line={2} gap={10}/>
               </div>
          </div>
      </div>
    </div>
  )
}

export default ShadowVideo

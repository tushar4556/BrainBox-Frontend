




import Card from "../components/Card";

import { Sidebar } from "../components/Sidebar";
import { useYoutubeContent } from "../hooks/useContent";


export const YoutubeBoard = () => {

  
  const yVideos = useYoutubeContent();

  return (
    <div className="flex">
      <Sidebar />

      <div className="bg-gray-50 w-full pb-100 ml-72 p-2">
        <div className="grid grid-cols-3 gap-4 mt-4">
         
          {yVideos.map((c: any) => (
            <Card
              key={c._id}
              title={c.title}
              type={c.type}
              link={c.link}
            />
          ))}
         
        </div>
      </div>
    </div>
  );
}


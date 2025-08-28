




import Card from "../components/Card";

import { Sidebar } from "../components/Sidebar";
import { useTwitterContent } from "../hooks/useContent";


export const TweetsBoard = () => {

  
  const tweets = useTwitterContent();

  return (
    <div className="flex">
      <Sidebar />

      <div className="bg-gray-50 w-full pb-100 ml-72 p-2">
        <div className="grid grid-cols-3 gap-4 mt-4">
         
          {tweets.map((c: any) => (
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


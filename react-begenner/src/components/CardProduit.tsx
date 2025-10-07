interface CardProduitProps {
  titre: string;
  description: string;
  prix: number;
  photo: string;
}
function CardProduit({ titre, description, prix, photo }: CardProduitProps) {
  return (
    <>
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-md border border-gray-200 rounded-lg max-w-sm dark:bg-gray-800 dark:border-gray-700">
          <img className="rounded-t-lg w-full" src={photo} alt="" />
          <div className="p-5">
            <a href="#">
              <h5 className="text-gray-900 font-bold text-2xl tracking-tight mb-2 dark:text-white">
                {titre}
              </h5>
            </a>
            <p className="font-normal text-gray-700 mb-3 dark:text-gray-400">
              {description}
            </p>
            <p className="font-bold text-gray-700 mb-3 dark:text-gray-400">
              XOF{prix}
            </p>
          </div>
        </div>
          
      </div>
          
    </>
  );
}
export default CardProduit;

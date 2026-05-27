const TableSkeleton = () => {

  return (

    <div className="space-y-4">

      {[...Array(5)].map(
        (_, index) => (

          <div

            key={index}

            className="
              h-20
              rounded-2xl
              bg-gray-200
              dark:bg-gray-800
              animate-pulse
            "
          />

        )
      )}

    </div>

  );

};

export default TableSkeleton;
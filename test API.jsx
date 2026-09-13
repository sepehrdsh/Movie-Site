  // useEffect(() => {
  //   fetch(
  //     "",
  //   )
  //     .then((response) => response.json())
  //     .then((data) => {
  //       console.log(data);
  //     });
  // }, []);

  // useEffect(() => {
  //   const apiKey = import.meta.env.VITE_WATCHMODE_API_KEY;

  //   fetch(
  //     `https://api.watchmode.com/v1/title/1651770/details/?apiKey=${apiKey}`,
  //   )
  //     .then((response) => response.json())
  //     .then((data) => {
  //       console.log(data);
  //     });
  // }, []);

  // useEffect(() => {
  //   const apiKey = import.meta.env.VITE_WATCHMODE_API_KEY;
  //   fetch(
  //     `https://api.watchmode.com/v1/list-titles/?types=movie&sort_by=release_date_desc&limit=50&apiKey=${apiKey}`,
  //   )
  //     .then((response) => response.json())
  //     .then((data) => {
  //       console.log(data.titles);
  //     });
  // }, []);
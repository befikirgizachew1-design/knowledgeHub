const asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch(next);
  };
};

//asyncHandler: eliminates the need to write repetitive try/catch
//Promise.resolve:  forces it to behave like a   resolved Promise
//next: middleware step trigger

export default asyncHandler;


//saving from writing try/catch blocks in every single controller.
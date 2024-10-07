const sample = async (data) => {
  return {
    success: true,
    message: "Hello dev! You managed to access the example route!",
    data: data
  }
}

export {sample}
export const SampleService = {sample}
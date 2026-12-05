import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ChakraProvider } from "@chakra-ui/react";

import App from "./App";
import { CourseProvider } from "./context/coursecontext";
import { system } from "./theme/system";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ChakraProvider value={system}>
      <BrowserRouter>
        <CourseProvider>
          <App />
        </CourseProvider>
      </BrowserRouter>
    </ChakraProvider>
  </StrictMode>
);
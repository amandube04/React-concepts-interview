import Debounce from "./concepts/Debounce/Debounce";
import Memo from "./concepts/Memo/Memo";
import UseMemo from "./concepts/UseMemo/UseMemo";
import UseCallback from "./concepts/UseCallback/UseCallback";
import UseRef from "./concepts/UseRef/UseRef";
import UseContext from "./concepts/UseContext/UseContext";
import UseQuery from "./concepts/UseQuery/UseQuery";
import CustomHooks from "./concepts/CustomHooks/CustomHooks";

function App() {
  return (
    <>
      <h1>React Interview Concepts</h1>
      {/* <hr />
      <Debounce />
      <hr /> */}
      <Memo />
      <hr />
      <UseMemo />
      <hr />
      <UseCallback />
      <hr />
      <UseRef />
      <hr />
      <UseContext />
      <hr />
      <UseQuery />
      <hr />
      <CustomHooks />
    </>
  );
}

export default App;

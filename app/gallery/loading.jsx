
import LoadingComp from "@/components/LoadingComp";
import "./loading.css";

export default function Loader() {
  return (
    <div className="loaderWrapper">
      <div className="loader">
        <LoadingComp variant="premium" />
      </div>
    </div>
  );
}

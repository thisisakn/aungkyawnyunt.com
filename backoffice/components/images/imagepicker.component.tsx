import React, { useEffect, useRef } from "react";

import styles from '@/styles/components/imagepicker.module.css';

export default function ImagePicker({ ...props }) {

  const imgWidth = props.imgWidth || '400px';
  const imgHeight = props.imgHeight || '200px';

  const inputFileRef = useRef<HTMLInputElement>(null);
  const imageContainer = useRef<HTMLImageElement>(null);

  useEffect(() => {
    async function LoadImage() {
      if (props.image && imageContainer) {
        if (imageContainer.current != null) {
          imageContainer.current.style.backgroundImage = "url('" + props.image + "')";
        }
      }
    }
    LoadImage()
  })
  const pickerOnChange = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    if (inputFileRef.current != null && imageContainer.current != null) {
      readURL(inputFileRef.current, imageContainer.current);
    }
  }
  const btnClick = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    if (inputFileRef.current != null) {
      inputFileRef.current.click();
    }
  }

  const readURL = (input: HTMLInputElement, divContainer: HTMLDivElement) => {
    if (input && input.files && input.files[0]) {
      const file = input.files[0];
      if (file.type.match('image.*')) {
        const reader = new FileReader();
        reader.onload = function (e: ProgressEvent<FileReader>) {
          const image: HTMLImageElement = new Image() as HTMLImageElement;
          if (image.src != null && e.target != null) {
            image.src = e.target.result as string;
            divContainer.style.backgroundImage = "url('" + e.target.result + "')";
            props.callBack({ name: file.name, content: e.target.result });
          }
        }
        reader.readAsDataURL(input.files[0]); // convert to base64 string
      }
    }
  }//end readURL

  return (
    <>
      <input
        type="file"
        onChange={pickerOnChange}
        style={{ display: "none" }}
        ref={inputFileRef}
        name="pickerImg"
        accept="image/png, image/jpeg, image/svg+xml"
      />
      <div
        className={`${styles.container}`}
        style={{ width: imgWidth, height: imgHeight }}
        onClick={btnClick}
        ref={imageContainer}
      >
        Click me<br />to Pick the image.
      </div>
    </>
  );
}

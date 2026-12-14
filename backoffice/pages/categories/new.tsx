import type { GetServerSidePropsContext } from 'next';
import type { ChangeEvent, MouseEvent } from 'react';
import { useState } from "react";
import Swal from 'sweetalert2';

// begin custom
import MainLayout from '@/layouts';
import ImagePicker from '@/components/images/imagepicker.component';
import CategoryPicker from '@/components/pickers/categorypicker.component';
import Btn from '@/components/buttons/btn.component';



import {submitFormData,b64toBlob} from '@/utility/ajax.function';
import {ShowError} from '@/utility/showerror.function';

import styles from '@/styles/page.new.module.css';

// end custom

export async function getServerSideProps(context: GetServerSidePropsContext) {
    const query = context.query;
    return { props: { query } }
}

type CategoryPageProps = {
    query: GetServerSidePropsContext['query'];
};

type ParentCategoryId = string | number;

export default function Category(_props: CategoryPageProps) {

    const _serviceName = "category";
    const _header = {
        "title":"Category : SetUp",
        "description" : "this is description",
        "pageName"  :   "Category : SetUp",
        "activeLink" : "category"
    };
    const [category_name, setCategoryName] = useState<string>("");
    const [category_image, setCategoryImage] = useState<string>("");
    const [categoryImageFile, setCategoryImageFile] = useState<File | null>(null);
    //category dialog box
    const [categoryBoxSearch, setCategoryBoxSearch] = useState<string>("");
    const [showCategoryPicker, setShowCategoryPicker] = useState<boolean>(false);
    const [categoryBoxPage_at, setCategoryBoxPage_at] = useState<number>(1);
    const [parent_category_id, setParent_category_id] =
        useState<ParentCategoryId>(0);
    const [parent_category_name, setParent_category_name] = useState<string>("");
    
    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        setCategoryName(e.target.value||"");
        
    }

    const categoryDialogBoxCancelEvent = (_e: MouseEvent<HTMLElement>) => {
        setShowCategoryPicker(false);
    }

    const chooseCategoryEvent = (_e: MouseEvent<HTMLElement>) => {
        setShowCategoryPicker(true);
    }
  
    const onCreate = async (_e: MouseEvent<HTMLElement>) => {
        var payLoad = new FormData();

        if(category_image!=""){
            var block = category_image.split(";");
            // Get the content type of the image
            var contentType = block[0].split(":")[1];// In this case "image/gif"
            // get the real base64 content of the file
            var realData = block[1].split(",")[1];// In this case "R0lGODlhPQBEAPeoAJosM...."
            var blob = b64toBlob(realData, contentType);
            payLoad.append('image',blob,'dump.jpg');
        }

        payLoad.append('category_name',category_name);
        payLoad.append('parent_id',String(parent_category_id));
        if (categoryImageFile) {
            payLoad.append('category_image',categoryImageFile);
        }

        let res = await submitFormData(payLoad,_serviceName);
        if(res.statusCode==200){
            Swal.fire(
                'Good job!',
                'You clicked the button!',
                'success'
            ).then(f=>{
                document.location = _serviceName + '/' + res.response.data.id;
            });
        }
        else{
            ShowError("Please Check the following.",res.response);
        }
    }
    
    return (
        <MainLayout
        head={ _header}
        showLoadingBox={false}
        dialogBox={
            <CategoryPicker 
                show={showCategoryPicker}
                title   ="Please Choose Category"
                onCloseEvent = {categoryDialogBoxCancelEvent}

                searchWord  =   {categoryBoxSearch}
                setCategoryBoxSearch = {setCategoryBoxSearch}
                page_at ={categoryBoxPage_at}
                setCategoryBoxPage_at={setCategoryBoxPage_at}
                category_id={parent_category_id}
                setParent_category_id={setParent_category_id}
                setParent_category_name={setParent_category_name}
            />
        }
        >
           
           <div className={styles.mainContainer}>
           
            <div className={styles.mainContainerHead}>
                <div className={styles.mainContainerHeadLeft}>
                    * Please careful, the fields with the star must be filled up.
                </div>
                <div className={styles.mainContainerHeadRight}>
                    

                    <Btn 
                        caption="Back" 
                        btnType="btn-light" 
                        icon="chevron-circle-left"
                        clickEvent={() => {document.location = _serviceName;}}
                    />
                </div>
            </div>
            <div className={styles.mainContainerBody}>
               
                <form className={`${styles.frm} ${styles.marginTop20px}`}>
                  
                    <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
                        <div className={styles.col50}>
                                <div className={`${styles.row} ${styles.upDown} ${styles.martinBottom20px}`}>
                                    <div className={`${styles.col100} ${styles.martinBottom10px}`}>
                                        <span >
                                            * Category Name
                                        </span>
                                    </div>
                                    <div className={styles.col100}>
                                        <input 
                                            type="text"
                                            value={category_name}
                                            placeholder="Category Name"
                                            className={'formControl textbox'}
                                            name="category_name"
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className={`${styles.row} ${styles.upDown} ${styles.martinBottom20px}`}>
                                    <div className={`${styles.col100} ${styles.martinBottom10px}`}>
                                        <span >
                                            * Parent Category
                                        </span>
                                    </div>
                                    <div className={styles.col100}>
                                        <div className={`${styles.row} ${styles.leftRight} ${styles.colCenterMiddle}`}>
                                            <div className={styles.col80}>
                                                <input 
                                                    type="hidden"
                                                    value={parent_category_id}
                                                    placeholder="Parent Category"
                                                    className={'formControl textbox'}
                                                    name="parent_id"
                                                    onChange={handleChange}
                                                />
                                                <input 
                                                    type="text"
                                                    value={parent_category_name}
                                                    placeholder="Parent Category"
                                                    className={'formControl textbox'}
                                                    name="parent_category_name"
                                                    onChange={handleChange}
                                                    readOnly
                                                />
                                            </div>
                                            <div className={`${styles.col20} ${styles.martinLeft10px}`}>
                                                
                                                <Btn 
                                                        caption="Choose" 
                                                        btnType="btn-light" 
                                                        icon="clipboard-check"
                                                        clickEvent={chooseCategoryEvent}
                                                    />
                                            </div>
                                        </div>
                                        
                                    </div>
                                </div>
                               
                        </div>
                        
                        <div className={`${styles.col50} ${styles.imagepickerContainer}`} >
                            <ImagePicker  
                                setCategoryImage={setCategoryImage}
                                setImageFile={setCategoryImageFile}
                            />
                        </div>
                    </div>
                    <div className={`${styles.row} ${styles.upDown} ${styles.marginTop20px} ${styles.colCenterMiddle}`}>
                        
                        <Btn 
                                caption="Create" 
                                btnType="btn-primary" 
                                className="marginLeft20" 
                                icon="pen"
                                clickEvent={onCreate}
                            />
                    </div>
                </form>

                
               
            </div>
           </div>
        </MainLayout>
    )
}
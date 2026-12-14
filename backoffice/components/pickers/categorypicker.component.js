import React, { useEffect, useState } from "react";
import Link from 'next/link'

import Pagination from '@/components/pagination/paginate.component';
import SearchBox from '@/components/searchbox/search.component';
import Btn from '@/components/buttons/btn.component';

import {getData} from '@/utility/ajax.function';

import styles from '@/styles/components/categorypicker.module.css';


export default function CategoryPicker({ ...props }) {
    let _serviceName = "admin/category";
    
    const [data, setData] = useState(null);

    const [state, setState] = React.useState();
    const [selected_category_id, setSelectedCategory] = React.useState(props.category_id);
    const [selected_category_name, setSelectedCategoryName] = React.useState("");

    const onOkEvent=(e)=>{
        e.preventDefault();
        if(selected_category_id){
            props.setParent_category_id(selected_category_id);
            props.setParent_category_name(selected_category_name);
            props.onCloseEvent(e);
        }
    }
    const onSelect=(e,i,n)=>{
        //props.onOKEvent(e,i);
        setSelectedCategory(i)
        setSelectedCategoryName(n)
    }
    

    const onSearchClick = async(e)=>{
        e.preventDefault();
        let _parameters = {
            page_at     :   1
        };
        props.setCategoryBoxPage_at(1)
        _parameters.search = props.searchWord ||"";
        let data = await getData(_parameters,_serviceName);
        setData(data)
    }

   
    const onPaginateClick = async (e,i)=>{
        e.preventDefault();

        setState({
            "page_at":i,
        });
        let _parameters = {
            page_at     :   i,
            search      :   props.searchWord || ""
        };
        
        let data = await getData(_parameters,_serviceName);
        setData(data)
    }

    useEffect(() => {
      async function FetchData(){
        let filter = {
          search           : props.searchWord||"",
          page_at             : props.page_at||1,
          selected_category_id:props.category_id||0,
          
        }
        setState(filter);


        //let data = await getData({page_at : props.page_at||1},_serviceName);
        let data = await getData(filter,_serviceName);

        setData(data)
      }
      FetchData();
    }, []);//end useEffect


    if(props.show){
        if(!data){
            return <>Loading...</>
        }

        let paginate = data.paginate;
        let categoryList = data.data;
        
        let categoryRow = categoryList.map((x,i)=>{
            return(
                <tr key={"keytr"+i}>
                    <td style={{width:'10%'}}>{x.id}</td>
                    <td style={{width:'25%'}}>&nbsp;&nbsp;{x.name}</td>
                    <td style={{textAlign:'center',width:'15%'}}> 0</td>
                    <td style={{textAlign:'center',width:'10%'}}> {x.parent_id}</td>
                    <td>&nbsp;&nbsp;{x.parent_name}</td>
                    <td style={{padding:5,width:'10%'}}>

                        <input 
                            type="radio" 
                            name="parent_category_id" 
                            value={x.id}
                            onChange={(e)=>onSelect(e,x.id,x.name)}
                          
                        />
                       
                    </td>
                </tr>
            );
        });
        
        return(
            <div className={styles.mainContainer}>
                <div className={styles.innerContainer}>
                    <div className={styles.headerContainer}>
                        <div className={styles.headerContainerInner}>
                            <div>
                            <i className="fas fa-sitemap" style={{color:"var(--theme)"}} />  &nbsp; &nbsp;{props.title}
                            </div>
                            <div className={styles.btnClose} onClick={props.onCloseEvent}>
                                <i className="fas fa-times-circle" />
                            </div>
                        </div>
                    </div>
                    <div className={styles.searchContainer}>
                        <div className={styles.searchContainerLeft}>
                            <SearchBox 
                                onChange={(e)=>{props.setCategoryBoxSearch(e.target.value)}}
                                onSearchClick={onSearchClick}
                                searchWord={props.searchWord||""}
                            /> 
                        </div>
                        <div className={styles.paginContainer}>
                            <Pagination 
                                styles={styles} 
                                paginate={paginate} 
                                clickEvent={onPaginateClick}
                            />
                        </div>
                        
                    </div>
                    <div className={styles.bodyContainer}>
                        <div className={styles.bodyContainerInner}>
                            <table className={styles.tblListing}>
                                <thead>
                                    <tr>
                                        <th>#ID</th>
                                        <th>Name</th>
                                        <th>Sub Category Count</th>
                                        <th>Parent ID</th>
                                        <th>Parent Name</th>
                                        <th>Action </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {categoryRow}
                                </tbody>
                                </table>
                        </div>  
                    </div>
                    <div className={styles.footerContainer}>
                        <div className={styles.footerContainerInner}>

                            <Btn 
                                caption="Cancel" 
                                btnType="btn-secondary" 
                                className="marginLeft20" 
                                clickEvent={props.onCloseEvent}
                            />

                            <Btn 
                                caption="OK" 
                                btnType="btn-primary" 
                                className="marginLeft20"
                                clickEvent={onOkEvent} 
                            />
                            
                        </div>
                    </div>
                </div>
            </div>
        );
       
    }
    else{
        return <></>
    }
}
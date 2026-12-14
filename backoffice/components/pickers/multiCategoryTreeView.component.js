import React, { useEffect, useState } from "react";

import Btn from 'AdminDashboard/components/buttons/btn';

import {getCategoryTree} from 'AdminDashboard/functions/ajax';

import styles from 'AdminDashboard/styles/components/multicategorytree';


export default function MultiCategoryTreeView({ ...props }) {
   
    const [data, setData] = useState(null);

    const [toggleElement,setToggleElement] = useState({});
    const loadData=async ()=>{
        let result = await getCategoryTree({"parent_id":0});
        setData(result.data);
        
        const recursiveCategoryFunction=(elements)=>{
            elements.forEach(elm=>{
                let obj = {};
                let isChecked = props.selectedValues.find(ee=>(ee.id==elm.id)) == undefined ? false : true;
                
                obj[elm.id] = isChecked;
                setToggleElement(toggleElement => toggleElement=Object.assign({}, toggleElement,obj));
                if(elm.child.length>0){
                    recursiveCategoryFunction(elm.child);
                }
            })
        }
        recursiveCategoryFunction(result.data.children);
    }
  //  loadData();
    const onCheckBoxChanged=async e=>{
        let obj = {"id":e.target.value,"name":e.target.getAttribute('tag')}
        if(e.target.checked){
            let tmp = props.selectedValues;
            tmp.push(obj);
            props.setSelectedValue([...tmp])
        }
        else{
           
            let tmp = props.selectedValues;
            var ids = tmp.map(ele => ele.id);
            var index = ids.indexOf(obj);
            tmp.splice(index,1);
            props.setSelectedValue([...tmp])
        }
    }
    const OnTreeIconClick= async (e)=>{
        let _id = e.target.getAttribute('tag')
         let tmp = toggleElement;
         tmp[_id]=!tmp[_id];
         setToggleElement({...tmp});
    }

    const onRefreshEvent=async (e)=>{
        let result = await getCategoryTree({"parent_id":0});
        setData(result.data);
        const recursiveCategoryFunction=(elements)=>{
            elements.forEach(elm=>{
                let obj = {};
                obj[elm.id] = false;
                setToggleElement(toggleElement => toggleElement=Object.assign({}, toggleElement,obj));
                if(elm.child.length>0){
                    recursiveCategoryFunction(elm.child);
                }
            })
        }
        recursiveCategoryFunction(result.data.children);
    }

    const onOkEvent = async e=>{
        props.okDialogBoxEvent(e);
    }

    useEffect(() => {
      async function FetchData(){
        await loadData();
      }
      FetchData()
       
    }, []);

    const genIcon=(_id,_tf)=>{
        return <i className={`fas ${_tf?"fa-sort-down":"fa-caret-right"} ${styles.toggleTreeIcon}`} onClick={OnTreeIconClick} tag={_id} ></i>
    }

    const noIcon=()=>{
        return <i>-</i>
    }

    const categoryTreeTemplate=(item)=>{
        return item.map(
            element => {
                let isChecked = props.selectedValues.find(elm=>(elm.id==element.id)) == undefined ? false : true;
               
                return(
                    <div key={"tree"+element.id} className={styles.treeContainer}>
                        <div className={styles.treeContainerInner}>
                            <div> 
                                {element.child.length>0?genIcon(element.id,toggleElement[element.id]):noIcon()} 
                                <input 
                                    type="checkbox" 
                                    id={"checkbox"+element.id} 
                                    tag={element.name} 
                                    value={element.id} 
                                    onChange={onCheckBoxChanged} 
                                    checked={isChecked}
                                /> 
                                <label htmlFor={"checkbox"+element.id} >{"  "+element.name}</label>
                            </div>
                            <div 
                                className={`${styles.childTreeContainer} ${toggleElement[element.id]?styles.show:styles.hidden}`}
                            >
                                {element.child.length>0?categoryTreeTemplate(element.child):null}
                            </div>
                        </div>
                    </div>
                )
            }
        )
    }

    if(props.show){
        if(!data){
            return <>Loading...</>
        }

        let categoryTreeHtml = <div className={styles.childTreeContainer}>{categoryTreeTemplate(data.children)}</div>
        return(
            <div className={styles.mainContainer}>
                <div className={styles.innerContainer}>
                    <div className={styles.headerContainer}>
                        <div className={styles.headerContainerInner}>
                            <div>
                            <i className="fas fa-sitemap" style={{color:"var(--theme)"}} />  &nbsp; &nbsp;{props.title}
                            </div>
                            <div className={styles.btnClose} onClick={props.cancelDialogBoxEvent}>
                                <i className="fas fa-times-circle" />
                            </div>
                        </div>
                    </div>
                    <div className={styles.messageContainer}>
                        <div className={styles.searchContainerLeft}>
                          To select/deselect the category, click on checkbox or label. As well as you can scroll down for the huge of data.
                        </div>
                        <div className={styles.paginContainer}>
                            <Btn 
                                caption="Refresh" 
                                btnType="btn-green" 
                                className="marginLeft20" 
                                icon="redo"
                                clickEvent={onRefreshEvent}
                            />
                        </div>
                        
                    </div>
                    <div className={styles.bodyContainer}>
                        <div className={styles.bodyContainerInner}>
                        <label>Root</label>
                       {categoryTreeHtml}
                        </div>  
                    </div>
                    <div className={styles.footerContainer}>
                        <div className={styles.footerContainerInner}>

                            <Btn 
                                caption="Cancel" 
                                btnType="btn-secondary" 
                                className="marginLeft20" 
                                icon="times"
                                clickEvent={props.cancelDialogBoxEvent}
                            />

                            <Btn 
                                caption="OK" 
                                btnType="btn-primary" 
                                className="marginLeft20"
                                icon="thumbs-up"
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
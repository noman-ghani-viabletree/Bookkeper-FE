/* eslint-disable no-constant-condition */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */

import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch,connect } from 'react-redux';
import { Redirect, useHistory } from 'react-router-dom';
import { FormProvider, useForm } from 'react-hook-form';
import Container from '@material-ui/core/Container/';
import Grid from '@material-ui/core/Grid';
import startCase from 'lodash/startCase';
import { Nav, TitleCard } from './components';
import { Button, Input, TransactionTypeCard } from '../../components';
import{} from "../../actions/UserActions"
import{getNextNodeRequest,popNode,resetNode,pushNode,postData} from "../../actions/NodeActions"
import{getTransactionsRequest} from "../../actions/TransactionsActions"
import s3Upload from '../../services/s3Upload';
import styles from './index.module.css';
import qs from "qs";

const AddTransaction: React.FC = (props): JSX.Element => {
  const history = useHistory();
  const dispatch = useDispatch();
  const methods = useForm();
  const [step, setStep] = useState('root');
  const curStepElement = useSelector((state: any) => state.node.node);
  const { chainName ,  data, chainId } = useSelector(
    (state: any) => state.node,
  );
  const { userName, authorised, otpVerified } = useSelector(
    (state: any) => state.user,
  );
  const strData = chainName+"/"+step; 

  useEffect(() => {
    dispatch(getNextNodeRequest(strData  , ()=>{
      console.log("Got new node")
    }));
  }, [step]);

  // eslint-disable-next-line no-console
  // console.log(useSelector((state: any) => state.global));

  const handleStepChange = async (
    id: string | null,
    curID?: string,
    title?: string,
    inputData?: string[],
    onBack?: boolean,
  ) => {
  
    if (curStepElement !== null && !onBack) {
      if (curStepElement.type === 'stream') {
        dispatch(pushNode(step, id));
      } else if (curStepElement.type === 'toggle')
        dispatch(pushNode(step, title));
      else if (curStepElement.type === 'inputForm')
        dispatch(pushNode(step, inputData));
      else if (curStepElement.type === 'progressBarForm')
        dispatch(pushNode(step, inputData));
    }
    if (id){setTimeout(() => setStep(id), 100)}
    else {
      setTimeout(() => {
        const payload = {
          username: userName,
          chainId,
          chainName,
        }
      
         dispatch(
          postData(payload , (status)=>{
          
            if (status) {
              dispatch(getTransactionsRequest())
              history.replace('/home/success')
            }
            else history.replace('/');
            
          })
         );
      }, 500);
      
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      
    }
  };

  const handleBackButton = (id: string | null) => {
    if (!id) {
      dispatch(resetNode());
      history.goBack();
    } else {
      dispatch(popNode());
      handleStepChange(id, undefined, undefined, undefined, true);
    }
  };

  const handleCrossButton = () => {
    history.replace('/');
  };

  const handleCardClick = (id: string, curID?: string, title?: string) => {
    handleStepChange(id, curID, title);
  };

  const handleButtonClick = async (data: any) => {
    const modifiedData: any = {};
    let file: File | null = null;
    Object.keys(data).forEach((key) => {
      methods.unregister(key);
      modifiedData[key] =
        typeof data[key] === 'string' ? data[key] : `${data[key]}`;
      if (data[key]['0'] && data[key]['0'].type) file = data[key]['0'];
    });
    if (file) {
      const res = await s3Upload(userName, file);
      Object.keys(data).forEach((key) => {
        if (data[key]['0'] && data[key]['0'].type)
          modifiedData[key] = res.location;
      });
    }
    handleStepChange(
      curStepElement.nextStep,
      undefined,
      undefined,
      modifiedData,
    );
  };

  return (
    <>
      {/* ENABLE - OTP */}
      {/* {(!authorised || !otpVerified) && <Redirect to="/home" />} */}
      {!authorised && <Redirect to="/home" />}

      {curStepElement !== null && (
        <Container
          maxWidth="sm"
          className={styles.container}
          style={{
            padding: '0px 16px',
            display: 'flex',
            overflowY: 'scroll',
          }}
        >
          <Nav
            onClick={() => handleBackButton(curStepElement.parent)}
            onCrossClick={handleCrossButton}
          />
          <p className={styles.text}>{curStepElement.title}</p>
          <p className={styles.otherText}>
            {!curStepElement.title && 'Other Details'}
          </p>
          {curStepElement.type !== 'inputForm' &&
            curStepElement.type !== 'progressBarForm' && (
              <Grid
                container
                justify="space-between"
                style={{ margin: '26px 0px' }}
              >
                {curStepElement.id === 'root' && (
                  <>
                    <Grid
                      container
                      justify="space-evenly"
                      className={styles.rootContainer}
                    >
                      {curStepElement.children.map((item: any) => {
                        if (item.title === 'Buy' || item.title === 'Sell')
                          return (
                            <TransactionTypeCard
                              type={item.title}
                              key={item.id}
                              onClick={() =>
                                handleCardClick(item.nextStep, item.id)
                              }
                            />
                          );
                        return null;
                      })}
                    </Grid>
                    <p className={styles.otherTText}>Other Transaction Types</p>
                    <Grid container justify="space-around">
                      {curStepElement.children.map((item: any) => {
                        if (item.title !== 'Buy' && item.title !== 'Sell')
                          return (
                            <TransactionTypeCard
                              type={item.title}
                              key={item.id}
                              onClick={() =>
                                handleCardClick(item.nextStep, item.id)
                              }
                            />
                          );
                        return null;
                      })}
                    </Grid>
                  </>
                )}
                {curStepElement.id !== 'root' &&
                  curStepElement.children.map((item: any) => (
                    <TitleCard
                      key={item.id}
                      title={item.title}
                      onClick={() =>
                        handleCardClick(item.nextStep, item.id, item.title)
                      }
                    />
                  ))}
              </Grid>
            )}
          {(curStepElement.type === 'inputForm' ||
            curStepElement.type === 'progressBarForm') && (
            <Grid className={styles.formGrid}>
              <FormProvider {...methods}>
                <form onSubmit={methods.handleSubmit(handleButtonClick)}>
                  <Grid container justify="space-around">
                    {curStepElement.children.map((item: any) =>{
                      debugger;
                      return(
                        <Input
                          key={item.id}
                          label={startCase(item.title)}
                          id={item.id}
                          type={item.inputType}
                          ref={methods.register({ required: item.required })}
                          lookups={item.lookupValues}
                          required={item.required}
                        />
                      )
                    })}
                  </Grid>
                  <Grid item>
                    <Button
                      variant="contained"
                      fullWidth
                      style={{ fontWeight: 700 }}
                      type="submit"
                    >
                      {curStepElement.nextStep ? 'NEXT' : 'FINISH'}
                    </Button>
                  </Grid>
                </form>
              </FormProvider>
            </Grid>
          )}
        </Container>
      )}
    </>
  );
};


const mapStateToProps = ({node}) => ({
  postArray :node.data
});
const actions = {getNextNodeRequest , popNode,postData , pushNode,resetNode};
export default connect(
  mapStateToProps,
  actions,
)(AddTransaction);

// Page de modification des coupons
import { View, Text, StyleSheet, Dimensions, TouchableOpacity,TextInput,ScrollView,PixelRatio } from 'react-native'
import React,{useState} from 'react'
import { Overlay } from 'react-native-elements'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import  DatePicker from 'react-native-modern-datepicker'
import { useDispatch } from 'react-redux'
import { editCoupon } from '../utilitaires/Redux'

import { SafeAreaView,useSafeAreaInsets } from 'react-native-safe-area-context'
import { useHeaderHeight } from '@react-navigation/elements'

const Edit = (props) => {
    const insets = useSafeAreaInsets()
    const headerHeight = useHeaderHeight();
    const windowHeight = Dimensions.get('window').height;

    // La zone utile réelle est :
    const contentHeight = windowHeight - headerHeight - insets.bottom;
    
    const dispatch = useDispatch()
    const index = props.route.params.index
    const [couleur,setCouleur] = useState(props.route.params.coupon.couleur)
    const [verset,setVerset] = useState(props.route.params.coupon.verset)
    const [contenu,setContenu] = useState(props.route.params.coupon.contenu)
    const [date,setDate] = useState(props.route.params.coupon.date)

    const [showCouleurs,setShowCouleurs] = useState(false)
    const couleurs = ["#AEC760","#000000","#10D1FF","#00AC94","#0076AC","#00433E","#002443","#406F00","#008DCC","#3DA6FF","#0059C5","#AE009A","#FF3EF9","#FF8AFB","#C58AFF","#83003E","#C3005B","#FF4B9F","#A20005","#59C400","#1800CD","#FF31FA","#FF8BFC","#4C8D26","#882380","#DE60CA","#338309","#E48716","#FAAB01","#C9D46C","#DFBCB2","#344C11","#778D45","#680003","#BC0000","#F5704A","#828D00","#EFB9AD","#058240","#87C159","#F3C301","#536F01","#E8B100","#3F6358","#5C7728","#F8AE29","#B76C49","#00457E","#2F70AF","#012E4A","#036280","#378BA4","#81BECE","#0BA5BE","#00718F","#013F4E","#9D0050","#A40023","#002A94","#0F007C","#0022B9","#0062D3","#FFB21D","#C30000"]

    const [showDate,setShowDate] = useState(false)

    const [show,setShow] = useState(false)

    // Formatage de date
    const formatDate = (date)=>{
        const newDate = new Date(date.replaceAll('/','-'))
        const dayOption = {weekday:'long'}
        const dayFormatter = new Intl.DateTimeFormat('fr-FR',dayOption)

        const monthOption = {month:'long'}
        const monthFormatter = new Intl.DateTimeFormat('fr-FR',monthOption)
        return {jour:dayFormatter.format(newDate).charAt(0).toUpperCase()+dayFormatter.format(newDate).slice(1),mois:monthFormatter.format(newDate).charAt(0).toUpperCase()+monthFormatter.format(newDate).slice(1),date:newDate.getDate(),annee:newDate.getFullYear()}
    } 
  return (
    <KeyboardAwareScrollView
        style={{ flex: 1 }} // Prend tout l'espace
        contentContainerStyle={{ flexGrow: 1 }} // Permet au contenu de s'étendre
        enableOnAndroid={true} // Important pour Android
        extraScrollHeight={20} // Ajoute une marge au-dessus du clavier
    >
        <View style={Style.container} >
            <View style={{backgroundColor:couleur,width:Dimensions.get('window').width-10,height:contentHeight/6,justifyContent:'center',alignItems:'center'}}>
                <Text style={{color:'#FFFFFF',fontSize:30,textAlign:'center',fontWeight:'bold',textShadowColor:'rgba(0,0,0,1)',textShadowOffset:{width:2,height:2,},textShadowRadius:1}}> Couleur de l'arière plan</Text>
            </View>
            <TouchableOpacity style={[Style.bouton1,{height:contentHeight/12}]} onPress={()=>setShowCouleurs(true)}>
                <Text style={Style.titreBouton1}>Changer la couleur de l'arière plan</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[Style.bouton1,{height:contentHeight/12}]} onPress={()=>setShowDate(true)}>
                <Text style={Style.titreBouton1}>{date.length==0?"Séléctionnez la date":new Date(date.replaceAll('/','-')+'T12:00:00.000+00:00').toLocaleDateString()}</Text>
            </TouchableOpacity>
            <TextInput placeholderTextColor={'rgba(0,0,0,0.5)'} value={verset} onChangeText={setVerset} style={[Style.verset,{height:contentHeight/12}]} placeholder="Entrez le verset" selectionColor={couleur} />
            <TextInput placeholderTextColor={'rgba(0,0,0,0.5)'} value={contenu} onChangeText={setContenu} style={[Style.contenu,{height:contentHeight/3}]} placeholder='Entrez le contenu du verset' multiline selectionColor={couleur} />
            <View style={{width:Dimensions.get('window').width-10,flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
                <TouchableOpacity style={[Style.bouton2,{height:contentHeight/12}]} onPress={()=>{
                    if(date.length>0&&verset.length>0&&contenu.length>0) setShow(true)
                }}>
                    <Text style={Style.titreBouton2}>Previsualiser</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[Style.bouton2,{height:contentHeight/12}]} onPress={()=>{
                    if(date.length>0&&verset.length>0&&contenu.length>0){
                        dispatch(editCoupon({index,coupon:{date,verset,contenu,time:date.replaceAll('/','-')+'T12:00:00.000+00:00',couleur}}))
                        props.navigation.goBack()
                    }
                }}>
                    <Text style={Style.titreBouton2}>Enregistrer</Text>
                </TouchableOpacity>
            </View>

            {/* Selection de la couleur */}
            <Overlay isVisible={showCouleurs} onBackdropPress={()=>setShowCouleurs(false)} overlayStyle={{height:Dimensions.get('window').height*0.7,width:Dimensions.get('window').width*0.75,backgroundColor:'#FFFFFF',borderRadius:0,paddingHorizontal:5,paddingTop:5,paddingBottom:0}}>
                <ScrollView>
                    {
                        couleurs.map((item,index)=>{
                            return(
                                <TouchableOpacity key={index} style={{backgroundColor:item,width:Dimensions.get('window').width*0.75-10,height:Dimensions.get('window').height/15,marginBottom:5}} onPress={()=>{setCouleur(item);setShowCouleurs(false)}}>

                                </TouchableOpacity>
                            )
                        })
                    }
                </ScrollView>
            </Overlay>

            {/* Selection de la date */}
            <Overlay isVisible={showDate} onBackdropPress={()=>setShowDate(false)} overlayStyle={{padding:0,height:Dimensions.get('window').height/2.5,width:Dimensions.get('window').width*0.75,backgroundColor:'#FFFFFF',borderRadius:20}}>
                <DatePicker
                    isGregorian
                    onSelectedChange={setDate}
                    mode='calendar'
                    selected={date}
                    onDateChange={(data)=>{setDate(data);setShowDate(false)}}
                    options={{
                        backgroundColor:'#FFFFFF',textHeaderColor:'#AEC760',textDefaultColor:'#1A2902',borderColor:'#AEC760',mainColor:'#AEC760',
                    }}
                />
            </Overlay>

            {/* Previsualisation du ticket */}
            <Overlay isVisible={show} onBackdropPress={()=>setShow(false)} overlayStyle={{width:Dimensions.get('window').width-10,height:contenu.length<201? Dimensions.get('window').width-10:Dimensions.get('window').width+120,padding:0,backgroundColor:'#FFFFFF',justifyContent:'space-between',alignItems:'center'}} >
                <View style={{backgroundColor:couleur,width:Dimensions.get('window').width-10,height:contenu.length<201? Dimensions.get('window').width-10:Dimensions.get('window').width+120,justifyContent:'space-evenly',alignItems:'center'}}>
                    <View style={{alignItems:'center'}}>
                        <Text style={{color:'#FFFFFF',fontSize:contenu.length < 351 ? 20/PixelRatio.getFontScale():19/PixelRatio.getFontScale(),fontWeight:'bold',textShadowColor:'#000000',textShadowOffset:{width:0.8,height:0.8},textShadowRadius:1}}>{date.length>0&& formatDate(date).jour}</Text>
                        <Text style={{color:'#FFFFFF',fontSize:contenu.length < 351 ? 30/PixelRatio.getFontScale():25/PixelRatio.getFontScale(),fontWeight:'bold',textShadowColor:'#000000',textShadowOffset:{width:0.8,height:0.8},textShadowRadius:1}}>{date.length>0&& formatDate(date).date}</Text>
                        <Text style={{color:'#FFFFFF',fontSize:contenu.length < 351 ? 20/PixelRatio.getFontScale():18/PixelRatio.getFontScale(),fontWeight:'bold',borderBottomColor:'#FFFFFF',borderBottomWidth:2,textShadowColor:'#000000',textShadowOffset:{width:0.8,height:0.8},textShadowRadius:1}}>{date.length>0&& formatDate(date).mois} {date.length>0&& formatDate(date).annee} </Text>
                    </View>
                    <Text style={{color:'#FFFFFF',fontSize:contenu.length < 351 ? 25/PixelRatio.getFontScale():23/PixelRatio.getFontScale(),fontWeight:'bold',textShadowColor:'rgba(0,0,0,1)',textShadowOffset:{width:1,height:1},textShadowRadius:1,textAlign:'center',letterSpacing:0.5}}>{contenu} </Text>
                    <Text style={{color:'#FFFFFF',fontSize:contenu.length < 351 ? 20/PixelRatio.getFontScale():18/PixelRatio.getFontScale(),fontWeight:'bold',borderTopColor:'#FFFFFF',fontStyle:'italic'}}>{verset} </Text>
                </View>
            </Overlay>
        </View>
    </KeyboardAwareScrollView>
  )
}
const Style = StyleSheet.create({
  container:{
      flex:1,
      backgroundColor:'#FFFFFF',
      width:Dimensions.get('window').width,
    //   height:Dimensions.get('window').height-StatusBar.currentHeight-50,
      justifyContent:'space-evenly',
      alignItems:'center'
  },
  bouton1:{
      borderColor:'#1A2902',
      borderWidth:2,
      color:'#1A2902',
      width:Dimensions.get('window').width-10,
      height:Dimensions.get('window').height/12,
      justifyContent:'center',
      alignItems:'center',
      borderRadius:30
  },
  titreBouton1:{
      color:'#1A2902',
      fontSize:15,
      fontWeight:'bold'
  },
  verset:{
      borderColor:'#1A2902',
      borderWidth:2,
      color:'#1A2902',
      width:Dimensions.get('window').width-10,
      height:Dimensions.get('window').height/12,
      paddingLeft:5,
      borderRadius:20
  },
  contenu:{
    borderColor:'#1A2902',
    borderWidth:2,
    color:'#1A2902',
      width:Dimensions.get('window').width-10,
      height:Dimensions.get('window').height/3,
      borderRadius:20,
      textAlignVertical:'top',
      padding:10
  },
  bouton2:{
      backgroundColor:'#1A2902',
      width:'49.5%',
      height:Dimensions.get('window').height/12,
      justifyContent:'center',
      alignItems:'center',
      borderRadius:30
  },
  titreBouton2:{
      color:'#FFFFFF',
      fontSize:15,
      fontWeight:'bold'
  }
})

export default Edit
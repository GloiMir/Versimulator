// Page d'acceuil
import { View, Text, StyleSheet, Dimensions, TouchableOpacity,PixelRatio, Alert } from 'react-native'
import { Overlay } from 'react-native-elements'
import React,{useState,useRef,useEffect} from 'react'
import { MaterialIcons,FontAwesome5, Entypo, FontAwesome} from '@expo/vector-icons'

import {FlashList} from '@shopify/flash-list'
import { useSelector } from 'react-redux'

import { captureRef } from 'react-native-view-shot'
import * as Sharing from 'expo-sharing' 
import * as MediaLibrary from 'expo-media-library';


import { getCoupons } from '../utilitaires/Storage'
import { deleteCoupon, loadCoupons } from '../utilitaires/Redux'
import { useDispatch } from 'react-redux'

import {SafeAreaView,useSafeAreaInsets} from 'react-native-safe-area-context'

import {useHeaderHeight} from '@react-navigation/elements'
// import { useSafeAreaInsets } from 'react-native-safe-area-context'


const Home = (props) => {

    const insets = useSafeAreaInsets();
    const headerHeight = useHeaderHeight();
    const windowHeight = Dimensions.get('window').height;

    // La zone utile réelle est :
    const contentHeight = windowHeight - headerHeight - insets.bottom;

    const dispatch = useDispatch()
    const coupons = useSelector(state=>state.coupons)
    const [show,setShow] = useState(false)
    const couponRef = useRef()

    const [couleur,setCouleur] = useState('')
    const [verset,setVerset] = useState('')
    const [contenu,setContenu] = useState('')
    const [date,setDate] = useState('')

    const [coupon,setCoupon] = useState(null)
    const [index,setIndex] = useState(null)

    // Formatage de date
    const formatDate = (date)=>{
        const newDate = new Date(date.replaceAll('/','-'))
        const dayOption = {weekday:'long'}
        const dayFormatter = new Intl.DateTimeFormat('fr-FR',dayOption)

        const monthOption = {month:'long'}
        const monthFormatter = new Intl.DateTimeFormat('fr-FR',monthOption)
        return {jour:dayFormatter.format(newDate).charAt(0).toUpperCase()+dayFormatter.format(newDate).slice(1),mois:monthFormatter.format(newDate).charAt().toUpperCase()+monthFormatter.format(newDate).slice(1),date:newDate.getDate(),annee:newDate.getFullYear()}
    } 

    const shareCoupon = async () => {
        const ALBUM_NAME = 'Versimulator'
        try {
            const { granted } = await MediaLibrary.requestPermissionsAsync();
            if (!granted) {
                Alert.alert("Permission pour la librairie média non accordée.");
                return;
            }
            const temporaryUri = await captureRef(couponRef, { format: 'png', quality: 1, });
            const asset = await MediaLibrary.createAssetAsync(temporaryUri);

            // 5. Partager le fichier
            if (await Sharing.isAvailableAsync()) {
                Sharing.shareAsync(asset.uri)
                .then(async(res)=>{
                    const asset2 = await MediaLibrary.createAssetAsync(temporaryUri);
                    // await MediaLibrary.createAlbumAsync('Versimulator', asset, false);  // Nouveau dossier dans galerie

                    // 5. Trouver l'album ou le créer
                    let album = await MediaLibrary.getAlbumAsync(ALBUM_NAME);
                    
                    if (album == null) {
                        // Créer l'album et y ajouter le premier asset
                        album = await MediaLibrary.createAlbumAsync(ALBUM_NAME, asset2, false);
                    } else {
                        // Ajouter l'asset à l'album existant
                        // On vérifie d'abord que l'asset n'est pas déjà dans cet album pour éviter les doublons (facultatif mais bonne pratique)
                        await MediaLibrary.addAssetsToAlbumAsync([asset2], album, false);
                    }
                })
            } else {
                Alert.alert("Le partage n'est pas disponible sur cet appareil.");
            }
        } catch (error) {
            // Le log sera plus clair maintenant
            console.log(error)
            Alert.alert('Erreur de sauvegarde ou de partage du coupon.');
        }
    };

    const [showAvert,setShowAvert] = useState(false)
    const supprimerCoupon = ()=>{
        dispatch(deleteCoupon(index))
        setShow(false)
        setShowAvert(false)
    }

    const chargerCoupons = async()=>{
        if(await getCoupons() != null) dispatch(loadCoupons(await getCoupons()))
    }
    useEffect(()=>{
        chargerCoupons()
    },[])
    return (
        <SafeAreaView style={[Style.container,{height:contentHeight}]} edges={['right', 'left', 'bottom']}>
            <FlashList
                estimatedItemSize={50}
                data={coupons}
                renderItem={({item,index})=>{return(
                    <TouchableOpacity style={index>coupons.length-2 ? Style.lasteListe : Style.liste} onPress={()=>{
                        setCouleur(item.couleur)
                        setDate(item.date)
                        setContenu(item.contenu)
                        setVerset(item.verset)
                        setCoupon(item)
                        setIndex(index)
                        setShow(true)
                    }}>
                        <Text style={Style.contenu}>{item.contenu} </Text>
                        <View style={Style.contentElements}>
                            <Text style={Style.verset}>{item.verset} </Text>
                            <Text style={{backgroundColor:item.couleur,borderRadius:5,color:item.couleur}}>Jesus </Text>
                            <Text style={Style.verset}>{new Date(item.date.replaceAll('/','-')+'T12:00:00.000+00:00').toLocaleDateString()} </Text>
                        </View>
                    </TouchableOpacity>
                )}}
            />

            <TouchableOpacity style={{backgroundColor:'#1A2902',width:Dimensions.get('window').height/12,height:Dimensions.get('window').height/12,justifyContent:'center',alignItems:'center',position:'absolute',bottom:5,right:5,borderRadius:40}}
                onPress={()=>{
                    props.navigation.navigate('Add')
                }}
            >
                {/* <MaterialIcons name='add' color={'#FFFFFF'} size={32} /> */}
                <FontAwesome name="plus" size={26} color="#FFFFFF" />
            </TouchableOpacity>
            
            <Overlay isVisible={show} onBackdropPress={()=>setShow(false)} overlayStyle={{width:Dimensions.get('window').width-10,height:contenu.length<201? Dimensions.get('window').width+30:Dimensions.get('window').width+160,padding:0,backgroundColor:'#FFFFFF',justifyContent:'space-between',alignItems:'center'}} >
                <View ref={couponRef} collapsable={false} style={{backgroundColor:couleur,width:Dimensions.get('window').width-10,height:contenu.length<201? Dimensions.get('window').width-10:Dimensions.get('window').width+120,justifyContent:'space-evenly',alignItems:'center'}}>
                    <View style={{backgroundColor:couleur,width:Dimensions.get('window').width-10,height:contenu.length<201? Dimensions.get('window').width-10:Dimensions.get('window').width+120,justifyContent:'space-evenly',alignItems:'center'}}>
                        <View style={{alignItems:'center'}}>
                            <Text style={{color:'#FFFFFF',fontSize:contenu.length < 351 ? 20/PixelRatio.getFontScale():18/PixelRatio.getFontScale(),fontWeight:'bold',textShadowColor:'#000000',textShadowOffset:{width:0.8,height:0.8},textShadowRadius:1}}>{date.length>0&& formatDate(date).jour}</Text>
                            <Text style={{color:'#FFFFFF',fontSize:contenu.length < 351 ? 30/PixelRatio.getFontScale():25/PixelRatio.getFontScale(),fontWeight:'bold',textShadowColor:'#000000',textShadowOffset:{width:0.8,height:0.8},textShadowRadius:1}}>{date.length>0&& formatDate(date).date}</Text>
                            <Text style={{color:'#FFFFFF',fontSize:contenu.length < 351 ? 20/PixelRatio.getFontScale():18/PixelRatio.getFontScale(),fontWeight:'bold',borderBottomColor:'#FFFFFF',borderBottomWidth:2,textShadowColor:'#000000',textShadowOffset:{width:0.8,height:0.8},textShadowRadius:1}}>{date.length>0&& formatDate(date).mois} {date.length>0&& formatDate(date).annee} </Text>
                        </View>
                        <Text style={{color:'#FFFFFF',fontSize:contenu.length < 351 ? 25/PixelRatio.getFontScale():23/PixelRatio.getFontScale(),fontWeight:'bold',textShadowColor:'#000000',textShadowOffset:{width:1,height:1},textShadowRadius:1,textAlign:'center',letterSpacing:0.5}}>{contenu} </Text>
                        <Text style={{color:'#FFFFFF',fontSize:contenu.length < 351 ? 20/PixelRatio.getFontScale():18/PixelRatio.getFontScale(),fontWeight:'bold',borderTopColor:'#FFFFFF',fontStyle:'italic'}}>{verset} </Text>
                    </View>
                </View>
                <View style={{marginBottom:5,width:Dimensions.get('window').width-10,justifyContent:'space-evenly',alignItems:'center',flexDirection:'row'}}>
                    <TouchableOpacity onPress={shareCoupon}>
                        <FontAwesome5 name="share-alt" size={30} color="#1A2902" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=>{
                        props.navigation.navigate('Edit',{index,coupon});
                        setShow(false)
                    }}>
                        <Entypo name="edit" size={30} color="#1A2902" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=>{
                        setShowAvert(true)
                    }} >
                        <MaterialIcons name="delete" size={30} color="#1A2902" />
                    </TouchableOpacity>
                </View>
            </Overlay>

            {/* Suppression du coupon */}
            <Overlay isVisible={showAvert} onBackdropPress={()=>setShowAvert(false)} overlayStyle={{padding:0,height:Dimensions.get('window').height/4,width:Dimensions.get('window').width*0.7,backgroundColor:'#FFFFFF',borderRadius:20,justifyContent:'space-evenly',alignItems:'center'}}>
                <Text style={{color:'#1A2902',fontSize:16,fontWeight:'bold',textAlign:'center'}} >Etes-vous sûr de vouloir supprimer ce coupon ?</Text>
                <View style={{width:Dimensions.get('window').width*0.75,flexDirection:'row',justifyContent:'space-evenly',alignItems:'center'}}>
                    <TouchableOpacity style={{borderRadius:20,backgroundColor:'#1A2902',justifyContent:'center',alignItems:'center',height:Dimensions.get('window').height/15,width:2*Dimensions.get('window').height/15}}
                        onPress={supprimerCoupon}
                    >
                        <Text style={{color:'#FFFFFF',fontSize:14,fontWeight:'bold'}}>Oui</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{borderRadius:20,backgroundColor:'#1A2902',justifyContent:'center',alignItems:'center',height:Dimensions.get('window').height/15,width:2*Dimensions.get('window').height/15}}
                        onPress={()=>setShowAvert(false)}
                    >
                        <Text style={{color:'#FFFFFF',fontSize:14,fontWeight:'bold'}}>Non</Text>
                    </TouchableOpacity>
                </View>
            </Overlay>
        </SafeAreaView>
    )
}

const Style = StyleSheet.create({
    container : {
        flex:1,
        backgroundColor:'#FFFFFF',
        // height:Dimensions.get('window').height-50,
        width:Dimensions.get('window').width
    },
    liste:{
        padding:5,
        width:Dimensions.get('window').width-10,
        marginLeft:5,
        borderBottomColor:'#1A2902',
        borderBottomWidth:1
    },
    lasteListe:{
        padding:5,
        width:Dimensions.get('window').width-10,
        marginLeft:5,
        borderBottomColor:'#1A2902',
        borderBottomWidth:1,
        marginBottom: 10+Dimensions.get('window').height/12
    },
    contenu:{
        color:'#1A2902',
        fontSize:16,
        // fontWeight:'bold'
    },
    contentElements:{
        width:Dimensions.get('window').width-20,
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center'
    },
    verset:{
        color:'#1A2902',
        fontSize:14,
        fontStyle:'italic',
        fontWeight:'bold'
    }
})

export default Home
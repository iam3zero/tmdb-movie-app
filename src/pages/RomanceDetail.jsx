import {useState, useEffect} from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

import './upcomming.scss'

const RomanceDetail = () => {
    const apikey=import.meta.env.VITE_API_KEY;
    const {id}=useParams();
    const [credits, setCredits] = useState(null)
    const [isloading, setIsLoading]=useState(true);
    const [m, setM]=useState(null);
    useEffect(()=>{
        axios.get(`https://api.themoviedb.org/3/tv/${id}?api_key=${apikey}&language=ko-KR`)
        .then(res => {
            console.log(res.data);
            setM(res.data);
            setIsLoading(false);
        })
        // 출연진 ⭐ 추가
        axios.get(`https://api.themoviedb.org/3/tv/${id}/credits?api_key=${apikey}&language=ko-KR`)
            .then(res => {
            setCredits(res.data)
            })
    },[id])
    return (
        <div className='upCommingDetail'>
            <h2>프로그램 정보</h2>
            {
                isloading ? (<p className='loading'>로딩중입니다</p>) : (
                    <div className="upCommingDetailData">
                        <div className='detailImgBox'>
                            <img src={`https://image.tmdb.org/t/p/w500${m.backdrop_path}`} alt={m.name} />
                        </div>
                        <div className="detailTextBox">
                            <div className="textBoxTitle">{m.name}</div>
                            <div className="textBoxOriginal">{m.original_name}</div>
                            <div className="textBoxTagline">{m.tagline}</div>
                            <div className="textBoxOverview">줄거리 : {m.overview}</div>
                            <div className="textBoxAverage">평점 : {m.vote_average}⭐</div>
                            <div className="textBoxCount">좋아요 : {m.vote_count}💓</div>
                            <div className="textBoxPopularity">인기도 : {m.popularity}</div>
                            <div className="textBoxStatus">상태 : {m.status}</div>
                            <div className="textBoxEpisodes">에피소드 : {m.number_of_episodes}화</div>
                            <div className="textBoxCompany">
                                <span>제작사 : </span>
                                <div>
                                    {m.production_companies && m.production_companies.map((production) => (
                                        <span key={production.id} className='production'>{production.name}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="textBoxGenres">
                                <span>장르 : </span>
                                <div>
                                    {m.genres && m.genres.map((genre) => (
                                        <span key={genre.id} className='genres'>{genre.name}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="textBoxCast">
                            <span>출연진 : </span>
                            <div className="castList">
                                {credits && credits.cast.slice(0, 5).map(actor => (
                                    <div key={actor.id} className="actorItem">
                                    <img 
                                        src={`https://image.tmdb.org/t/p/w200${actor.profile_path}`} 
                                        alt={actor.name} 
                                    />
                                    <p>{actor.name}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )
            }
        </div>
    );
};

export default RomanceDetail;